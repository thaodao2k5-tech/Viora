import { createHash, randomBytes } from 'node:crypto';
import sql from 'mssql';
import type { Dashboard, Lead, LeadStatus, Offer, ShopSettings, Stats, StoreData } from '../src/store';
import type { ConsultationFormData } from '../src/types';
import { ApiError, catalog } from './validation';
import type { AnalyticsEvent, LeadSource, LeadUpdatePayload } from './validation';
import { calculateOrderTotals } from '../src/utils/orderPricing';

export interface DbConfig {
  server: string;
  port: number;
  database: string;
  user: string;
  password: string;
  encrypt: boolean;
  trustServerCertificate: boolean;
}

/** Đọc cấu hình từ biến môi trường. `test` chọn database dùng cho kiểm thử. */
export function dbConfigFromEnv(test = false, env = process.env): DbConfig {
  const database = (test ? env.DB_TEST_NAME : env.DB_NAME) || (test ? 'Viora_Test' : 'Viora');
  return {
    server: env.DB_SERVER || '127.0.0.1',
    port: Number(env.DB_PORT || '1433'),
    database,
    user: env.DB_USER || '',
    password: env.DB_PASSWORD || '',
    encrypt: env.DB_ENCRYPT !== 'false',
    trustServerCertificate: env.DB_TRUST_CERT === 'true',
  };
}

const settingKeys = ['hotline', 'email', 'address', 'facebook', 'zalo'] as const;
const duplicateKey = (error: unknown) => [2601, 2627].includes((error as { number?: number })?.number ?? 0);

type Param = [sql.ISqlTypeFactoryWithNoParams | sql.ISqlType, unknown];
type Params = Record<string, Param>;
type Target = sql.ConnectionPool | sql.Transaction;

const NVarChar = (n: number) => sql.NVarChar(n);
const VarChar = (n: number) => sql.VarChar(n);

async function query(target: Target, text: string, params: Params = {}) {
  const request = target instanceof sql.Transaction ? new sql.Request(target) : target.request();
  for (const [name, [type, value]] of Object.entries(params)) request.input(name, type, value);
  const result = await request.query(text);
  return result;
}

const iso = (value: unknown) => (value instanceof Date ? value.toISOString() : String(value));

export async function openStore(config: DbConfig, { reset = false } = {}) {
  if (reset && !config.database.endsWith('_Test')) {
    throw new Error('Chỉ được xoá dữ liệu trên database có tên kết thúc bằng _Test.');
  }
  const pool = new sql.ConnectionPool({
    server: config.server, port: config.port, database: config.database,
    user: config.user, password: config.password,
    options: { encrypt: config.encrypt, trustServerCertificate: config.trustServerCertificate },
    pool: { max: 10, min: 0, idleTimeoutMillis: 30_000 },
    connectionTimeout: 15_000, requestTimeout: 15_000,
  });
  pool.on('error', error => console.error('Lỗi kết nối SQL Server:', error.message));
  await pool.connect();

  async function transaction<T>(work: (tx: sql.Transaction) => Promise<T>): Promise<T> {
    const tx = new sql.Transaction(pool);
    await tx.begin();
    try {
      const result = await work(tx);
      await tx.commit();
      return result;
    } catch (error) {
      await tx.rollback().catch(() => undefined);
      throw error;
    }
  }

  async function seed() {
    for (const key of settingKeys) {
      await query(pool, `IF NOT EXISTS (SELECT 1 FROM dbo.Settings WHERE SettingKey = @k)
        INSERT dbo.Settings (SettingKey, SettingValue) VALUES (@k, N'')`, { k: [VarChar(40), key] });
    }
    for (const [id, { price, kind }] of catalog) {
      await query(pool, `IF NOT EXISTS (SELECT 1 FROM dbo.Offers WHERE OfferId = @id)
        INSERT dbo.Offers (OfferId, Kind, Price) VALUES (@id, @kind, @price)`,
      { id: [VarChar(60), id], kind: [VarChar(10), kind], price: [sql.Int, price] });
    }
  }

  async function resetData() {
    await query(pool, 'DELETE FROM dbo.AnalyticsEvents; DELETE FROM dbo.Leads;');
    await query(pool, `UPDATE dbo.Settings SET SettingValue = N'';`);
    for (const [id, { price }] of catalog) {
      await query(pool, 'UPDATE dbo.Offers SET Price = @price, Stock = NULL, IsActive = 1 WHERE OfferId = @id',
        { id: [VarChar(60), id], price: [sql.Int, price] });
    }
  }

  await seed();
  if (reset) await resetData();

  async function store(): Promise<StoreData> {
    const settingRows = (await query(pool, 'SELECT SettingKey, SettingValue FROM dbo.Settings')).recordset;
    const settings = Object.fromEntries(settingKeys.map(key => [key, ''])) as unknown as ShopSettings;
    for (const row of settingRows) if (row.SettingKey in settings) settings[row.SettingKey as keyof ShopSettings] = row.SettingValue;
    const offerRows = (await query(pool, 'SELECT OfferId, Price, Stock, IsActive FROM dbo.Offers ORDER BY Kind DESC, OfferId')).recordset;
    const order = [...catalog.keys()];
    const offers: Offer[] = offerRows
      .filter(row => catalog.has(row.OfferId))
      .map(row => ({ id: row.OfferId, price: row.Price, stock: row.Stock, active: !!row.IsActive }))
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    return { settings, offers };
  }

  async function leadRows(where = '', params: Params = {}): Promise<Lead[]> {
    const leads = (await query(pool, `SELECT LeadId, Code, FullName, Phone, Email, ContactChannel, Note, Source,
        Status, DealValue, Discount, ShippingFee, AdminNote, CreatedAt FROM dbo.Leads ${where} ORDER BY LeadId DESC`, params)).recordset;
    if (!leads.length) return [];
    const ids = leads.map(row => row.LeadId);
    const idList = ids.join(','); // giá trị nguyên do máy chủ tạo, không đến từ người dùng
    const items = (await query(pool, `SELECT LeadId, OfferId, NameSnapshot, PriceSnapshot, Quantity FROM dbo.LeadItems WHERE LeadId IN (${idList}) ORDER BY LeadId, Position`)).recordset;
    const events = (await query(pool, `SELECT LeadId, FromStatus, ToStatus, Note, CreatedAt FROM dbo.LeadEvents WHERE LeadId IN (${idList}) ORDER BY EventId`)).recordset;
    return leads.map(row => {
      const leadItems = items
        .filter(item => item.LeadId === row.LeadId)
        .map(item => ({
          offerId: String(item.OfferId),
          name: String(item.NameSnapshot),
          unitPrice: Number(item.PriceSnapshot),
          quantity: Number(item.Quantity),
        }));
      return {
        code: row.Code,
        fullName: row.FullName,
        phone: row.Phone,
        email: row.Email,
        interestedProducts: leadItems.map(item => item.offerId),
        items: leadItems,
        contactChannel: row.ContactChannel,
        note: row.Note,
        agreedToPolicy: true,
        source: row.Source,
        createdAt: iso(row.CreatedAt),
        status: row.Status,
        dealValue: row.DealValue,
        discount: Number(row.Discount ?? 0),
        shippingFee: Number(row.ShippingFee ?? 0),
        adminNote: row.AdminNote,
        history: events.filter(event => event.LeadId === row.LeadId).map(event => ({
          from: event.FromStatus, to: event.ToStatus, note: event.Note, at: iso(event.CreatedAt),
        })),
      };
    });
  }

  async function stats(): Promise<Stats> {
    const status = (await query(pool, 'SELECT Status, COUNT(*) AS N, ISNULL(SUM(CASE WHEN Status = \'won\' THEN DealValue END), 0) AS Revenue FROM dbo.Leads GROUP BY Status')).recordset;
    const byStatus = { new: 0, contacted: 0, won: 0, closed: 0 } as Record<LeadStatus, number>;
    let revenue = 0;
    for (const row of status) { byStatus[row.Status as LeadStatus] = row.N; revenue += row.Revenue; }
    const byDay = (await query(pool, `SELECT CONVERT(VARCHAR(10), CreatedAt, 23) AS Day, COUNT(*) AS N FROM dbo.Leads
      WHERE CreatedAt >= DATEADD(DAY, -29, CAST(SYSUTCDATETIME() AS DATE)) GROUP BY CONVERT(VARCHAR(10), CreatedAt, 23) ORDER BY Day`)).recordset;
    const top = (await query(pool, `SELECT TOP 5 OfferId, MAX(NameSnapshot) AS Name, COUNT(*) AS N FROM dbo.LeadItems
      GROUP BY OfferId ORDER BY COUNT(*) DESC, OfferId`)).recordset;
    const sources = (await query(pool, 'SELECT Source, COUNT(*) AS N FROM dbo.Leads GROUP BY Source')).recordset;
    const events = (await query(pool, `SELECT EventType, COUNT(DISTINCT SessionId) AS N FROM dbo.AnalyticsEvents
      WHERE CreatedAt >= DATEADD(DAY, -30, SYSUTCDATETIME()) GROUP BY EventType`)).recordset;
    const count = (type: string) => events.find(row => row.EventType === type)?.N ?? 0;
    return {
      total: Object.values(byStatus).reduce((sum, n) => sum + n, 0),
      byStatus,
      revenue,
      byDay: byDay.map(row => ({ day: row.Day, count: row.N })),
      topOffers: top.map(row => ({ id: row.OfferId, name: row.Name, count: row.N })),
      bySource: Object.fromEntries(sources.map(row => [row.Source, row.N])),
      funnel: { pageViews: count('page_view'), openConsult: count('open_consult'),
        submitConsult: count('submit_consult'), chatOpen: count('chat_open') },
    };
  }

  async function dashboard(): Promise<Dashboard> {
    const [base, leads, summary] = await Promise.all([store(), leadRows(), stats()]);
    return { ...base, leads, stats: summary };
  }

  async function createLead(input: ConsultationFormData & { requestId: string; source?: LeadSource }): Promise<{ code: string }> {
    const fingerprint = createHash('sha256').update(JSON.stringify(input)).digest('hex');
    const { requestId, source = 'contact', ...customer } = input;
    const existing = async () => {
      const row = (await query(pool, 'SELECT Code, Fingerprint FROM dbo.Leads WHERE RequestId = @id',
        { id: [sql.UniqueIdentifier, requestId] })).recordset[0];
      if (!row) return null;
      if (row.Fingerprint !== fingerprint) {
        throw new ApiError(409, 'Mã yêu cầu đã được dùng cho nội dung khác. Vui lòng kiểm tra lại.');
      }
      // Không bao giờ trả thông tin khách, trạng thái hay ghi chú nội bộ qua biểu mẫu công khai.
      return { code: String(row.Code) };
    };
    const found = await existing();
    if (found) return found;

    const code = 'TV-' + randomBytes(6).toString('hex').toUpperCase();
    try {
      await transaction(async tx => {
        const inserted = await query(tx, `INSERT dbo.Leads (Code, RequestId, Fingerprint, FullName, Phone, Email,
            ContactChannel, Note, Source, ConsentAt)
          OUTPUT inserted.LeadId
          VALUES (@code, @request, @fingerprint, @name, @phone, @email, @channel, @note, @source, SYSUTCDATETIME())`, {
          code: [VarChar(20), code], request: [sql.UniqueIdentifier, requestId], fingerprint: [sql.Char(64), fingerprint],
          name: [NVarChar(100), customer.fullName], phone: [VarChar(15), customer.phone],
          email: [NVarChar(254), customer.email], channel: [VarChar(5), customer.contactChannel],
          note: [NVarChar(1000), customer.note], source: [VarChar(10), source],
        });
        const leadId = inserted.recordset[0].LeadId as number;
        const ids = customer.interestedProducts.filter(id => id !== 'unknown');
        for (const [position, id] of ids.entries()) {
          await query(tx, `INSERT dbo.LeadItems (LeadId, OfferId, NameSnapshot, PriceSnapshot, Quantity, Position)
            SELECT @lead, OfferId, @name, Price, 1, @position FROM dbo.Offers WHERE OfferId = @offer`, {
            lead: [sql.Int, leadId], offer: [VarChar(60), id], name: [NVarChar(150), catalog.get(id)!.name],
            position: [sql.TinyInt, position],
          });
        }
        await query(tx, `INSERT dbo.LeadEvents (LeadId, FromStatus, ToStatus, Note) VALUES (@lead, NULL, 'new', N'Khách gửi yêu cầu')`,
          { lead: [sql.Int, leadId] });
      });
    } catch (error) {
      // Ràng buộc UNIQUE xử lý các lần gửi lại đồng thời.
      if (duplicateKey(error)) {
        const again = await existing();
        if (again) return again;
      }
      throw error;
    }
    return { code };
  }

  async function updateLead(code: string, { status, adminNote, dealValue, items, discount, shippingFee }: LeadUpdatePayload) {
    await transaction(async tx => {
      const row = (await query(tx, `SELECT LeadId, Status, Discount, ShippingFee
        FROM dbo.Leads WITH (UPDLOCK, ROWLOCK) WHERE Code = @code`,
        { code: [VarChar(20), code] })).recordset[0];
      if (!row) throw new ApiError(404, 'Không tìm thấy yêu cầu tư vấn.');

      const hasOrderPayload = items !== undefined || discount !== undefined || shippingFee !== undefined;
      if (hasOrderPayload) {
        const existingItems = (await query(tx, `SELECT OfferId, NameSnapshot, PriceSnapshot, Quantity
          FROM dbo.LeadItems WHERE LeadId = @id ORDER BY Position`, { id: [sql.Int, row.LeadId] })).recordset;
        const existingByOffer = new Map<string, { name: string; price: number; quantity: number }>(
          existingItems.map(item => [
            String(item.OfferId),
            { name: String(item.NameSnapshot), price: Number(item.PriceSnapshot), quantity: Number(item.Quantity) },
          ]),
        );

        const offerRows = (await query(tx, 'SELECT OfferId, Price FROM dbo.Offers')).recordset;
        const offerPriceById = new Map<string, number>(
          offerRows.map(offer => [String(offer.OfferId), Number(offer.Price)]),
        );

        const resolvedItems = items !== undefined
          ? items.map(item => {
              const existing = existingByOffer.get(item.offerId);
              const catalogEntry = catalog.get(item.offerId);
              if (!catalogEntry) throw new ApiError(400, 'Sản phẩm không tồn tại trong danh mục.');
              const unitPrice = existing && existing.price > 0
                ? existing.price
                : (offerPriceById.get(item.offerId) ?? catalogEntry.price);
              const name = existing ? existing.name : catalogEntry.name;
              return { offerId: item.offerId, name, unitPrice, quantity: item.quantity };
            })
          : existingItems.map(item => ({
              offerId: String(item.OfferId),
              name: String(item.NameSnapshot),
              unitPrice: Number(item.PriceSnapshot),
              quantity: Number(item.Quantity),
            }));

        const effectiveDiscount = discount ?? Number(row.Discount ?? 0);
        const effectiveShippingFee = shippingFee ?? Number(row.ShippingFee ?? 0);
        const calc = calculateOrderTotals(resolvedItems, effectiveDiscount, effectiveShippingFee);
        if (!calc.ok) throw new ApiError(400, calc.error);

        if (items !== undefined) {
          await query(tx, 'DELETE FROM dbo.LeadItems WHERE LeadId = @id', { id: [sql.Int, row.LeadId] });
          for (const [position, item] of resolvedItems.entries()) {
            await query(tx, `INSERT dbo.LeadItems (LeadId, OfferId, NameSnapshot, PriceSnapshot, Quantity, Position)
              VALUES (@lead, @offer, @name, @price, @qty, @position)`, {
              lead: [sql.Int, row.LeadId],
              offer: [VarChar(60), item.offerId],
              name: [NVarChar(150), item.name],
              price: [sql.Int, item.unitPrice],
              qty: [sql.Int, item.quantity],
              position: [sql.TinyInt, position],
            });
          }
        }

        await query(tx, `UPDATE dbo.Leads SET Status = @status,
            AdminNote = CASE WHEN @hasNote = 1 THEN @note ELSE AdminNote END,
            DealValue = @deal,
            Discount = @discount,
            ShippingFee = @shippingFee,
            UpdatedAt = SYSUTCDATETIME() WHERE LeadId = @id`, {
          id: [sql.Int, row.LeadId],
          status: [VarChar(10), status],
          hasNote: [sql.Bit, adminNote !== undefined],
          note: [NVarChar(2000), adminNote ?? ''],
          deal: [sql.Int, calc.totals.total],
          discount: [sql.Int, calc.totals.discount],
          shippingFee: [sql.Int, calc.totals.shippingFee],
        });
      } else {
        await query(tx, `UPDATE dbo.Leads SET Status = @status,
            AdminNote = CASE WHEN @hasNote = 1 THEN @note ELSE AdminNote END,
            DealValue = CASE WHEN @hasDeal = 1 THEN @deal ELSE DealValue END,
            UpdatedAt = SYSUTCDATETIME() WHERE LeadId = @id`, {
          id: [sql.Int, row.LeadId], status: [VarChar(10), status],
          hasNote: [sql.Bit, adminNote !== undefined], note: [NVarChar(2000), adminNote ?? ''],
          hasDeal: [sql.Bit, dealValue !== undefined], deal: [sql.Int, dealValue ?? null],
        });
      }

      if (row.Status !== status) {
        await query(tx, 'INSERT dbo.LeadEvents (LeadId, FromStatus, ToStatus) VALUES (@id, @from, @to)', {
          id: [sql.Int, row.LeadId], from: [VarChar(10), row.Status], to: [VarChar(10), status],
        });
      }
    });
  }

  async function deleteLead(code: string) {
    const result = await query(pool, 'DELETE FROM dbo.Leads WHERE Code = @code', { code: [VarChar(20), code] });
    if (!result.rowsAffected[0]) throw new ApiError(404, 'Không tìm thấy yêu cầu tư vấn.');
  }

  async function purgeLeads(months: number): Promise<number> {
    const result = await query(pool, 'DELETE FROM dbo.Leads WHERE CreatedAt < DATEADD(MONTH, -@months, SYSUTCDATETIME())',
      { months: [sql.Int, months] });
    return result.rowsAffected[0];
  }

  async function saveSettings(settings: ShopSettings) {
    await transaction(async tx => {
      for (const key of settingKeys) {
        await query(tx, 'UPDATE dbo.Settings SET SettingValue = @v, UpdatedAt = SYSUTCDATETIME() WHERE SettingKey = @k',
          { k: [VarChar(40), key], v: [NVarChar(300), settings[key]] });
      }
    });
  }

  async function saveOffer({ id, price, stock, active, expectedStock }:
    Omit<Offer, 'active'> & { active?: boolean; expectedStock?: number | null }) {
    // So sánh cả số lượng cụ thể lẫn trạng thái không giới hạn (NULL) trong cùng một câu lệnh.
    const result = await query(pool, `UPDATE dbo.Offers SET Price = @price, Stock = @stock,
        IsActive = CASE WHEN @hasActive = 1 THEN @active ELSE IsActive END, UpdatedAt = SYSUTCDATETIME()
      WHERE OfferId = @id AND (@skip = 1 OR Stock = @expected OR (Stock IS NULL AND @expected IS NULL))`, {
      id: [VarChar(60), id], price: [sql.Int, price], stock: [sql.Int, stock],
      hasActive: [sql.Bit, active !== undefined], active: [sql.Bit, active ?? true],
      skip: [sql.Bit, expectedStock === undefined], expected: [sql.Int, expectedStock ?? null],
    });
    if (!result.rowsAffected[0]) throw new ApiError(409, 'Tồn kho đã thay đổi. Vui lòng tải lại trước khi sửa.');
  }

  async function recordEvent({ sessionId, type, path, offerId, utmSource }: AnalyticsEvent) {
    await query(pool, `INSERT dbo.AnalyticsEvents (SessionId, EventType, Path, OfferId, UtmSource)
      VALUES (@session, @type, @path, @offer, @utm)`, {
      session: [sql.Char(32), sessionId], type: [VarChar(20), type], path: [NVarChar(200), path],
      offer: [VarChar(60), offerId ?? null], utm: [VarChar(60), utmSource ?? null],
    });
  }

  return {
    store, dashboard, createLead, updateLead, deleteLead, purgeLeads, saveSettings, saveOffer, recordEvent,
    ping: () => query(pool, 'SELECT 1 AS ok'),
    close: () => pool.close(),
  };
}

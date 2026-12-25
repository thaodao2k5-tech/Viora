// Áp dụng các tệp server/sql/0*-*.sql (trừ 000) lên database. Chạy lại nhiều lần vẫn an toàn.
//   npm run db:migrate          -> DB_NAME
//   npm run db:migrate:test     -> DB_TEST_NAME
// Cần tài khoản có quyền tạo bảng: đặt DB_MIGRATE_USER và DB_MIGRATE_PASSWORD, nếu không sẽ dùng DB_USER.
import 'dotenv/config';
import { readdirSync, readFileSync } from 'node:fs';
import sql from 'mssql';

const test = process.argv.includes('--test');
const env = process.env;
const database = (test ? env.DB_TEST_NAME : env.DB_NAME) || (test ? 'Viora_Test' : 'Viora');
const user = env.DB_MIGRATE_USER || env.DB_USER;
const password = env.DB_MIGRATE_PASSWORD || env.DB_PASSWORD;
if (!user || !password) {
  console.error('Thiếu DB_USER/DB_PASSWORD (hoặc DB_MIGRATE_USER/DB_MIGRATE_PASSWORD) trong .env.');
  process.exit(1);
}
const pool = new sql.ConnectionPool({
  server: env.DB_SERVER || '127.0.0.1', port: Number(env.DB_PORT || '1433'), database, user, password,
  options: { encrypt: env.DB_ENCRYPT !== 'false', trustServerCertificate: env.DB_TRUST_CERT === 'true' },
});
try {
  await pool.connect();
  const files = readdirSync('server/sql').filter(name => /^00[1-9]-.*\.sql$/.test(name)).sort();
  for (const file of files) {
    const batches = readFileSync('server/sql/' + file, 'utf8').split(/^\s*GO\s*$/im).map(part => part.trim()).filter(Boolean);
    for (const batch of batches) await pool.request().batch(batch);
    console.log('Đã áp dụng ' + file + ' lên ' + database);
  }
} catch (error) {
  console.error('Không chạy được migrate: ' + error.message);
  process.exitCode = 1;
} finally {
  await pool.close();
}

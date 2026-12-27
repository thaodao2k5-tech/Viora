-- Cấu trúc database VIORA (SQL Server 2022). Có thể chạy lại nhiều lần.
SET NOCOUNT ON;
GO
IF OBJECT_ID(N'dbo.Settings', N'U') IS NULL
CREATE TABLE dbo.Settings (
    SettingKey   VARCHAR(40)   NOT NULL PRIMARY KEY,   -- hotline, email, address, facebook, zalo
    SettingValue NVARCHAR(300) NOT NULL DEFAULT N'',
    UpdatedAt    DATETIME2(0)  NOT NULL DEFAULT SYSUTCDATETIME()
);
GO
IF OBJECT_ID(N'dbo.Offers', N'U') IS NULL
CREATE TABLE dbo.Offers (
    OfferId   VARCHAR(60)  NOT NULL PRIMARY KEY,       -- khớp id trong src/data
    Kind      VARCHAR(10)  NOT NULL CHECK (Kind IN ('product','combo')),
    Price     INT          NOT NULL CHECK (Price BETWEEN 1 AND 1000000000),
    Stock     INT          NULL     CHECK (Stock BETWEEN 0 AND 1000000),
    IsActive  BIT          NOT NULL DEFAULT 1,
    UpdatedAt DATETIME2(0) NOT NULL DEFAULT SYSUTCDATETIME()
);
GO
IF OBJECT_ID(N'dbo.Leads', N'U') IS NULL
CREATE TABLE dbo.Leads (
    LeadId         INT IDENTITY(1,1) PRIMARY KEY,
    Code           VARCHAR(20)      NOT NULL UNIQUE,
    RequestId      UNIQUEIDENTIFIER NOT NULL UNIQUE,
    Fingerprint    CHAR(64)         NOT NULL,
    FullName       NVARCHAR(100)    NOT NULL,
    Phone          VARCHAR(15)      NOT NULL,
    Email          NVARCHAR(254)    NOT NULL DEFAULT N'',
    ContactChannel VARCHAR(5)       NOT NULL CHECK (ContactChannel IN ('phone','zalo')),
    Note           NVARCHAR(1000)   NOT NULL DEFAULT N'',
    Source         VARCHAR(10)      NOT NULL DEFAULT 'contact'
                   CHECK (Source IN ('contact','product','combo','chatbot')),
    ConsentAt      DATETIME2(0)     NOT NULL,
    Status         VARCHAR(10)      NOT NULL DEFAULT 'new'
                   CHECK (Status IN ('new','contacted','won','closed')),
    DealValue      INT              NULL CHECK (DealValue >= 0),
    Discount       INT              NOT NULL CONSTRAINT DF_Leads_Discount DEFAULT 0 CONSTRAINT CK_Leads_Discount_NonNegative CHECK (Discount >= 0),
    ShippingFee    INT              NOT NULL CONSTRAINT DF_Leads_ShippingFee DEFAULT 0 CONSTRAINT CK_Leads_ShippingFee_NonNegative CHECK (ShippingFee >= 0),
    AdminNote      NVARCHAR(2000)   NOT NULL DEFAULT N'',
    CreatedAt      DATETIME2(0)     NOT NULL DEFAULT SYSUTCDATETIME(),
    UpdatedAt      DATETIME2(0)     NOT NULL DEFAULT SYSUTCDATETIME()
);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Leads_Status_Created')
CREATE INDEX IX_Leads_Status_Created ON dbo.Leads (Status, CreatedAt DESC);
GO
IF OBJECT_ID(N'dbo.LeadItems', N'U') IS NULL
CREATE TABLE dbo.LeadItems (
    LeadId        INT           NOT NULL REFERENCES dbo.Leads(LeadId) ON DELETE CASCADE,
    OfferId       VARCHAR(60)   NOT NULL REFERENCES dbo.Offers(OfferId),
    NameSnapshot  NVARCHAR(150) NOT NULL,
    PriceSnapshot INT           NOT NULL,
    Quantity      INT           NOT NULL CONSTRAINT DF_LeadItems_Quantity DEFAULT 1 CONSTRAINT CK_LeadItems_Quantity_Range CHECK (Quantity BETWEEN 1 AND 100000),
    Position      TINYINT       NOT NULL DEFAULT 0,   -- giữ đúng thứ tự khách chọn
    PRIMARY KEY (LeadId, OfferId)
);
GO
IF OBJECT_ID(N'dbo.LeadEvents', N'U') IS NULL
CREATE TABLE dbo.LeadEvents (
    EventId    INT IDENTITY(1,1) PRIMARY KEY,
    LeadId     INT           NOT NULL REFERENCES dbo.Leads(LeadId) ON DELETE CASCADE,
    FromStatus VARCHAR(10)   NULL,
    ToStatus   VARCHAR(10)   NOT NULL,
    Note       NVARCHAR(500) NOT NULL DEFAULT N'',
    CreatedAt  DATETIME2(0)  NOT NULL DEFAULT SYSUTCDATETIME()
);
GO
IF OBJECT_ID(N'dbo.AnalyticsEvents', N'U') IS NULL
CREATE TABLE dbo.AnalyticsEvents (
    EventId   BIGINT IDENTITY(1,1) PRIMARY KEY,
    SessionId CHAR(32)      NOT NULL,
    EventType VARCHAR(20)   NOT NULL
              CHECK (EventType IN ('page_view','open_consult','submit_consult','chat_open')),
    Path      NVARCHAR(200) NOT NULL,
    OfferId   VARCHAR(60)   NULL,
    UtmSource VARCHAR(60)   NULL,
    CreatedAt DATETIME2(0)  NOT NULL DEFAULT SYSUTCDATETIME()
);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Analytics_Type_Created')
CREATE INDEX IX_Analytics_Type_Created ON dbo.AnalyticsEvents (EventType, CreatedAt);
GO

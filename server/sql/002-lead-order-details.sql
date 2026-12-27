-- Migration an toàn cho thông tin chốt đơn (chạy lại nhiều lần không mất dữ liệu).
SET NOCOUNT ON;
GO
IF COL_LENGTH(N'dbo.Leads', N'Discount') IS NULL
BEGIN
    ALTER TABLE dbo.Leads
        ADD Discount INT NOT NULL CONSTRAINT DF_Leads_Discount DEFAULT 0;
END
GO
IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = N'CK_Leads_Discount_NonNegative' AND parent_object_id = OBJECT_ID(N'dbo.Leads'))
BEGIN
    ALTER TABLE dbo.Leads WITH CHECK
        ADD CONSTRAINT CK_Leads_Discount_NonNegative CHECK (Discount >= 0);
END
GO
IF COL_LENGTH(N'dbo.Leads', N'ShippingFee') IS NULL
BEGIN
    ALTER TABLE dbo.Leads
        ADD ShippingFee INT NOT NULL CONSTRAINT DF_Leads_ShippingFee DEFAULT 0;
END
GO
IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = N'CK_Leads_ShippingFee_NonNegative' AND parent_object_id = OBJECT_ID(N'dbo.Leads'))
BEGIN
    ALTER TABLE dbo.Leads WITH CHECK
        ADD CONSTRAINT CK_Leads_ShippingFee_NonNegative CHECK (ShippingFee >= 0);
END
GO
IF COL_LENGTH(N'dbo.LeadItems', N'Quantity') IS NULL
BEGIN
    ALTER TABLE dbo.LeadItems
        ADD Quantity INT NOT NULL CONSTRAINT DF_LeadItems_Quantity DEFAULT 1;
END
GO
IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = N'CK_LeadItems_Quantity_Range' AND parent_object_id = OBJECT_ID(N'dbo.LeadItems'))
BEGIN
    ALTER TABLE dbo.LeadItems WITH CHECK
        ADD CONSTRAINT CK_LeadItems_Quantity_Range CHECK (Quantity BETWEEN 1 AND 100000);
END
GO

-- Chạy một lần bằng quyền quản trị SQL Server (dev local):
--   sqlcmd -S localhost -E -C -i server/sql/000-create-database.sql -v DbName=Viora AppUser=viora_app AppPassword="<mật khẩu>"
-- Hosting dùng Azure SQL / SmarterASP: tạo database và user bằng giao diện của nhà cung cấp, bỏ qua file này.
SET NOCOUNT ON;
IF DB_ID(N'$(DbName)') IS NULL
    EXEC(N'CREATE DATABASE [$(DbName)] COLLATE Vietnamese_100_CI_AI');
GO
IF SUSER_ID(N'$(AppUser)') IS NULL
    EXEC(N'CREATE LOGIN [$(AppUser)] WITH PASSWORD = N''$(AppPassword)'', CHECK_POLICY = ON, DEFAULT_DATABASE = [$(DbName)]');
GO
USE [$(DbName)];
GO
IF USER_ID(N'$(AppUser)') IS NULL
    EXEC(N'CREATE USER [$(AppUser)] FOR LOGIN [$(AppUser)]');
-- Quyền tối thiểu: chỉ đọc/ghi dữ liệu, không sửa cấu trúc bảng.
ALTER ROLE db_datareader ADD MEMBER [$(AppUser)];
ALTER ROLE db_datawriter ADD MEMBER [$(AppUser)];
GO

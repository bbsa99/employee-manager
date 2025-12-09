-- Create and select the database
CREATE DATABASE IF NOT EXISTS receipt_db;
USE receipt_db;

-- 1. Employees
CREATE TABLE Employees (
    EmployeeId INT AUTO_INCREMENT PRIMARY KEY,
    FirstName VARCHAR(100) NOT NULL,
    LastName VARCHAR(100) NOT NULL,
    Phone VARCHAR(30) UNIQUE NOT NULL,
    Role VARCHAR(50) NOT NULL,
    Status VARCHAR(20) DEFAULT 'Active',
    HiredAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Customers
CREATE TABLE Customers (
    CustomerId INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(150) NOT NULL,
    Phone VARCHAR(30) UNIQUE NOT NULL,
    Email VARCHAR(150),
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Receipts
CREATE TABLE Receipts (
    ReceiptId BIGINT AUTO_INCREMENT PRIMARY KEY,
    ReceiptNumber VARCHAR(30) UNIQUE NOT NULL,
    EmployeeId INT NOT NULL,
    CustomerId INT NOT NULL,
    Status VARCHAR(20) DEFAULT 'Draft',
    Currency VARCHAR(10) DEFAULT 'ETB',
    Subtotal DECIMAL(19,2) NOT NULL,
    TaxTotal DECIMAL(19,2) NOT NULL,
    DiscountTotal DECIMAL(19,2) NOT NULL,
    Total DECIMAL(19,2) NOT NULL,
    IssuedAt DATETIME NOT NULL,
    FinalizedAt DATETIME,
    ExpiresAt DATETIME,
    PublicUrl VARCHAR(400),
    ImageUrl VARCHAR(400),
    BankTransactionId VARCHAR(100),
    Version INT DEFAULT 1,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (EmployeeId) REFERENCES Employees(EmployeeId),
    FOREIGN KEY (CustomerId) REFERENCES Customers(CustomerId)
);

-- 4. ReceiptItems
CREATE TABLE ReceiptItems (
    ItemId BIGINT AUTO_INCREMENT PRIMARY KEY,
    ReceiptId BIGINT NOT NULL,
    Name VARCHAR(150) NOT NULL,
    Description VARCHAR(400),
    Quantity DECIMAL(10,2) NOT NULL,
    UnitPrice DECIMAL(19,2) NOT NULL,
    TaxRate DECIMAL(5,2) DEFAULT 0.00,
    Discount DECIMAL(19,2) DEFAULT 0.00,
    FOREIGN KEY (ReceiptId) REFERENCES Receipts(ReceiptId)
);

-- 5. SmsLogs
CREATE TABLE SmsLogs (
    SmsId BIGINT AUTO_INCREMENT PRIMARY KEY,
    ReceiptId BIGINT NOT NULL,
    Phone VARCHAR(30) NOT NULL,
    Provider VARCHAR(50),
    MessageSid VARCHAR(100),
    Status VARCHAR(30),
    ErrorCode VARCHAR(50),
    ErrorMessage VARCHAR(400),
    SentAt DATETIME,
    UpdatedAt DATETIME,
    FOREIGN KEY (ReceiptId) REFERENCES Receipts(ReceiptId)
);

-- 6. AuditLogs
CREATE TABLE AuditLogs (
    AuditId BIGINT AUTO_INCREMENT PRIMARY KEY,
    ActorType VARCHAR(20), -- 'Employee', 'Employer', 'System'
    ActorId INT,
    EntityType VARCHAR(30), -- 'Receipt', 'Customer', etc.
    EntityId BIGINT,
    Action VARCHAR(30), -- 'Create', 'Update', 'Finalize', etc.
    DiffJson TEXT,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);


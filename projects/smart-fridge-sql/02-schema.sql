-- 1. USER Table (Base Table)
CREATE TABLE [USER] (
    UserID INT PRIMARY KEY,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE, -- Candidate Key
    PhoneNumber VARCHAR(20) UNIQUE      -- Candidate Key
)

-- 2. ADMIN Table (ISA Subclass)
CREATE TABLE ADMIN (
    UserID INT PRIMARY KEY,
    AdminRole VARCHAR(50),
    SystemPrivileges VARCHAR(200),
    LastLoginDate DATETIME,
    SecurityClearance INT,
    AssignedDepartment VARCHAR(50),
    FOREIGN KEY (UserID) REFERENCES [USER](UserID) ON DELETE CASCADE
)

-- 3. REGULAR_USER Table (ISA Subclass)
CREATE TABLE REGULAR_USER (
    UserID INT PRIMARY KEY,
    DisplayName VARCHAR(50),
    HouseholdRole VARCHAR(50),
    NotificationPreference VARCHAR(50),
    DietaryRestriction VARCHAR(100),
    AccountStatus VARCHAR(20),
    FOREIGN KEY (UserID) REFERENCES [USER](UserID) ON DELETE CASCADE
)

-- 4. FRIDGE Table
CREATE TABLE FRIDGE (
    FridgeID INT PRIMARY KEY,
    Brand VARCHAR(50),
    Model VARCHAR(50),
    Capacity DECIMAL(10,2) CHECK (Capacity > 0), -- CHECK Constraint 1
    InstallationDate DATETIME
)

-- 5. MANAGES Table (M:N Relationship)
CREATE TABLE MANAGES (
    UserID INT,
    FridgeID INT,
    PRIMARY KEY (UserID, FridgeID),
    FOREIGN KEY (UserID) REFERENCES [USER](UserID),
    FOREIGN KEY (FridgeID) REFERENCES FRIDGE(FridgeID)
)

-- 6. STORAGE_AREA Table (Weak Entity)
CREATE TABLE STORAGE_AREA (
    FridgeID INT,
    AreaName VARCHAR(50),
    Type VARCHAR(50),
    MaxCapacity DECIMAL(10,2),
    TargetTemperature DECIMAL(5,2),
    CurrentTemperature DECIMAL(5,2),
    PRIMARY KEY (FridgeID, AreaName),
    FOREIGN KEY (FridgeID) REFERENCES FRIDGE(FridgeID) ON DELETE CASCADE
)

-- 7. CATEGORY Table (Recursive Relationship)
CREATE TABLE CATEGORY (
    CategoryID INT PRIMARY KEY,
    CategoryName VARCHAR(50) NOT NULL,
    Description VARCHAR(5000),
    TargetStorageTemp DECIMAL(5,2),
    IconImage VARCHAR(100),
    ParentCategoryID INT NULL,
    FOREIGN KEY (ParentCategoryID) REFERENCES CATEGORY(CategoryID)
)

-- 8. FOOD_ITEM Table (Main Table with Multiple FKs)
CREATE TABLE FOOD_ITEM (
    ItemID INT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Amount DECIMAL(10,2) CHECK (Amount > 0), -- CHECK Constraint 2
    AddedDate DATETIME DEFAULT GETDATE(),    -- DEFAULT Constraint 1
    ExpirationDate DATETIME,
    UserID INT,
    CategoryID INT,
    FridgeID INT,
    AreaName VARCHAR(50),
    FOREIGN KEY (UserID) REFERENCES [USER](UserID),
    FOREIGN KEY (CategoryID) REFERENCES CATEGORY(CategoryID),
    FOREIGN KEY (FridgeID, AreaName) REFERENCES STORAGE_AREA(FridgeID, AreaName)
)

-- 9. PACKAGED_FOOD Table (ISA Subclass)
CREATE TABLE PACKAGED_FOOD (
    ItemID INT PRIMARY KEY,
    Barcode VARCHAR(50) UNIQUE, -- Candidate Key
    BrandName VARCHAR(100),
    IngredientsList VARCHAR(MAX),
    NutritionalInfo VARCHAR(MAX),
    PackagingType VARCHAR(50),
    FOREIGN KEY (ItemID) REFERENCES FOOD_ITEM(ItemID) ON DELETE CASCADE
)

-- 10. FRESH_FOOD Table (ISA Subclass)
CREATE TABLE FRESH_FOOD (
    ItemID INT PRIMARY KEY,
    SpoilageRisk VARCHAR(50),
    IsOrganic BIT,
    OriginFarm VARCHAR(100),
    StorageInstruction VARCHAR(MAX),
    FreshnessStatus VARCHAR(50),
    FOREIGN KEY (ItemID) REFERENCES FOOD_ITEM(ItemID) ON DELETE CASCADE
)

-- 11. SENSOR Table
CREATE TABLE SENSOR (
    SensorID INT PRIMARY KEY,
    SensorType VARCHAR(50),
    Manufacturer VARCHAR(100),
    InstallationDate DATETIME,
    BatteryStatus INT,
    FridgeID INT,
    FOREIGN KEY (FridgeID) REFERENCES FRIDGE(FridgeID)
)

-- 12. SENSOR_LOG Table (Weak Entity)
CREATE TABLE SENSOR_LOG (
    SensorID INT,
    LogTimestamp DATETIME,
    MeasuredValue DECIMAL(10,2),
    MeasurementUnit VARCHAR(20),
    AlertTriggered BIT DEFAULT 0, -- DEFAULT Constraint 2
    SystemNotes VARCHAR(MAX),
    PRIMARY KEY (SensorID, LogTimestamp),
    FOREIGN KEY (SensorID) REFERENCES SENSOR(SensorID) ON DELETE CASCADE
)

-- 13. CONSUMPTION_LOG Table
CREATE TABLE CONSUMPTION_LOG (
    LogID INT PRIMARY KEY,
    ActionType VARCHAR(50) DEFAULT 'Consumed', -- DEFAULT Constraint 3
    ActionDate DATETIME,
    Quantity DECIMAL(10,2),
    ReasonForWaste VARCHAR(MAX),
    ItemID INT,
    FOREIGN KEY (ItemID) REFERENCES FOOD_ITEM(ItemID)
)

-- 14. RECIPE Table
CREATE TABLE RECIPE (
    RecipeID INT PRIMARY KEY,
    Title VARCHAR(100),
    PreparationTime INT,
    DifficultyLevel VARCHAR(50),
    CookingInstructions VARCHAR(MAX)
)

-- 15. RECIPE_SUGGESTS Table (M:N Relationship)
CREATE TABLE RECIPE_SUGGESTS (
    RecipeID INT,
    ItemID INT,
    PRIMARY KEY (RecipeID, ItemID),
    FOREIGN KEY (RecipeID) REFERENCES RECIPE(RecipeID),
    FOREIGN KEY (ItemID) REFERENCES FOOD_ITEM(ItemID)
)

-- 16. WASTE_REPORT Table
CREATE TABLE WASTE_REPORT (
    ReportID INT PRIMARY KEY NONCLUSTERED,
    GenerationDate DATETIME,
    TotalMoneySpent DECIMAL(10,2),
    TotalWasteAmount DECIMAL(10,2),
    ReportPeriod VARCHAR(50),
    UserID INT,
    FOREIGN KEY (UserID) REFERENCES [USER](UserID)
)

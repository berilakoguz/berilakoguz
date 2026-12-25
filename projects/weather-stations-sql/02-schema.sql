-- 1. LOCATION TABLE
CREATE TABLE LOCATION (
    LocationID INT PRIMARY KEY,
    City VARCHAR(100) NOT NULL,
    Region VARCHAR(100),
    Country VARCHAR(100),
    -- Check Constraint 1: Latitude validation
    Latitude DECIMAL(10, 7) CHECK (Latitude BETWEEN -90 AND 90),
    Longitude DECIMAL(10, 7) CHECK (Longitude BETWEEN -180 AND 180),
    Population INT
)

-- 2. WEATHER_STATION TABLE
CREATE TABLE WEATHER_STATION (
    StationID INT PRIMARY KEY,
    StationName VARCHAR(100) NOT NULL,
    StationCode VARCHAR(100) UNIQUE, -- Candidate Key
    InstallationDate DATE,
    -- Default Constraint 1: Operating status
    OperatingStatus VARCHAR(50) DEFAULT 'Active',
    Altitude INT,
    ContactNumber VARCHAR(20),
    LocationID INT,
    FOREIGN KEY (LocationID) REFERENCES LOCATION(LocationID)
)

-- 3. SENSOR TABLE
CREATE TABLE SENSOR (
    SensorID INT PRIMARY KEY,
    SensorType VARCHAR(100) NOT NULL,
    Manufacturer VARCHAR(100),
    ModelName VARCHAR(100),
    InstallationDate DATE,
    -- Default Constraint 2: Accuracy rate
    AccuracyRate DECIMAL(5, 2) DEFAULT 95.00,
    SensorStatus VARCHAR(50) DEFAULT 'Online',
    StationID INT,
    FOREIGN KEY (StationID) REFERENCES WEATHER_STATION(StationID)
)

-- 4. SENSOR_READING (Weak Entity) 
CREATE TABLE SENSOR_READING (
    SensorID INT,
    ReadingDateTime DATETIME,
    ReadingValue DECIMAL(10, 2),
    Unit VARCHAR(20),
    MeasurementStatus VARCHAR(50) DEFAULT 'Valid',
    PRIMARY KEY (SensorID, ReadingDateTime),
    FOREIGN KEY (SensorID) REFERENCES SENSOR(SensorID) ON DELETE CASCADE
)

-- 5. EMPLOYEE TABLE
CREATE TABLE EMPLOYEE (
    EmployeeID INT PRIMARY KEY,
    FirstName VARCHAR(100) NOT NULL,
    LastName VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    PhoneNumber VARCHAR(20) UNIQUE,
    HireDate DATE DEFAULT GETDATE(),
    Position VARCHAR(100)
)

-- 6. TECHNICIAN (ISA Relationship) 
CREATE TABLE TECHNICIAN (
    EmployeeID INT PRIMARY KEY,
    CertificationLevel VARCHAR(100),
    Specialization VARCHAR(MAX),
    ToolKitID VARCHAR(50),
    LastTraining DATE,
    FOREIGN KEY (EmployeeID) REFERENCES EMPLOYEE(EmployeeID)
)

-- 7. WEATHER_ALERT (Recursive Relationship) 
CREATE TABLE WEATHER_ALERT (
    AlertID INT PRIMARY KEY,
    AlertType VARCHAR(100),
    -- Check Constraint 2: Severity validation
    SeverityLevel VARCHAR(50) CHECK (SeverityLevel IN ('Low', 'Medium', 'High', 'Critical')),
    IssueTime DATETIME DEFAULT GETDATE(),
    ExpiryTime DATETIME,
    StationID INT,
    FollowsAlertID INT,
    FOREIGN KEY (StationID) REFERENCES WEATHER_STATION(StationID),
    FOREIGN KEY (FollowsAlertID) REFERENCES WEATHER_ALERT(AlertID)
)

-- 8. FORECAST_MODEL TABLE
CREATE TABLE FORECAST_MODEL (
    ModelID INT PRIMARY KEY,
    ModelName VARCHAR(100),
    Version VARCHAR(50),
    AlgorithmType VARCHAR(100),
    CreatedDate DATE,
    LastUpdate DATETIME
)

-- 9. FORECAST_REPORT TABLE
CREATE TABLE FORECAST_REPORT (
    ReportID INT PRIMARY KEY,
    ForecastType VARCHAR(50),
    ForecastDuration VARCHAR(50),
    TempPrediction DECIMAL(5, 2),
    HumidityPrediction DECIMAL(5, 2),
    WindPrediction DECIMAL(5, 2),
    ModelID INT,
    FOREIGN KEY (ModelID) REFERENCES FORECAST_MODEL(ModelID)
)

-- 10. PUBLIC_BROADCAST TABLE
CREATE TABLE PUBLIC_BROADCAST (
    BroadcastID INT PRIMARY KEY,
    Platform VARCHAR(100),
    BroadcastTime DATETIME,
    AudienceReach INT,
    AlertID INT,
    FOREIGN KEY (AlertID) REFERENCES WEATHER_ALERT(AlertID)
)

-- 11. HISTORICAL_RECORD TABLE
CREATE TABLE HISTORICAL_RECORD (
    RecordID INT PRIMARY KEY,
    ArchiveDate DATE,
    AvgTemp DECIMAL(5, 2),
    MaxWindSpeed DECIMAL(5, 2),
    TotalPrecipitation DECIMAL(5, 2),
    StationID INT,
    FOREIGN KEY (StationID) REFERENCES WEATHER_STATION(StationID)
)

-- 12. CLIMATE_TREND TABLE
CREATE TABLE CLIMATE_TREND (
    TrendID INT PRIMARY KEY,
    TrendType VARCHAR(100),
    StartDate DATE,
    EndDate DATE,
    AnalysisResult VARCHAR(MAX),
    RecordID INT,
    FOREIGN KEY (RecordID) REFERENCES HISTORICAL_RECORD(RecordID)
)

-- 13. STATION_STAFF (M:N Relationship)
CREATE TABLE STATION_STAFF (
    EmployeeID INT,
    StationID INT,
    ShiftStart TIME,
    ShiftEnd TIME,
    PRIMARY KEY (EmployeeID, StationID),
    FOREIGN KEY (EmployeeID) REFERENCES EMPLOYEE(EmployeeID),
    FOREIGN KEY (StationID) REFERENCES WEATHER_STATION(StationID)
)

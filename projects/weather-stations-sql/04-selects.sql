-- Query 1: Retrieve all location details from the database
SELECT * FROM LOCATION

-- Query 2: Retrieve all information about weather stations
SELECT * FROM WEATHER_STATION

-- Query 1: Display only the names and official codes of the weather stations
SELECT StationName, StationCode FROM WEATHER_STATION

-- Query 2: List the first names, last names, and positions of all employees
SELECT FirstName, LastName, Position FROM EMPLOYEE

-- Query 1: Retrieve weather stations located at an altitude higher than 500 meters
SELECT * FROM WEATHER_STATION 
WHERE Altitude > 500

-- Query 2: Retrieve all temperature sensors from the sensor inventory
SELECT * FROM SENSOR 
WHERE SensorType = 'Temperature'

-- Query 1: Retrieve cities that start with the letter 'A'
SELECT * FROM LOCATION 
WHERE City LIKE 'A%'

-- Query 2: Find employees whose last names end with 'in' (e.g., Sahin, Aydin)
SELECT * FROM EMPLOYEE 
WHERE LastName LIKE '%in'

-- Query 1: List locations sorted by population in descending order
SELECT * FROM LOCATION 
ORDER BY Population DESC

-- Query 2: List sensors sorted by their installation date from oldest to newest
SELECT * FROM SENSOR 
ORDER BY InstallationDate ASC

-- Query 1: List employees sorted by position and then by hire date
SELECT * FROM EMPLOYEE 
ORDER BY Position ASC, HireDate DESC

-- Query 2: List weather stations sorted by altitude (highest first) and then by station name
SELECT * FROM WEATHER_STATION 
ORDER BY Altitude DESC, StationName ASC

-- Query 1: Retrieve the first 5 records from the location table
SELECT TOP 5 * FROM LOCATION

-- Query 2: Retrieve the most recent 5 sensor readings recorded
SELECT TOP 5 * FROM SENSOR_READING 
ORDER BY ReadingDateTime DESC

-- Query 1: Retrieve 20 percent of the historical weather records for analysis
SELECT TOP 20 PERCENT * FROM HISTORICAL_RECORD

-- Query 2: Retrieve 20 percent of the public broadcasts for auditing
SELECT TOP 20 PERCENT * FROM PUBLIC_BROADCAST

-- Query 1: Group weather stations by location and count them, showing min/max altitudes per location
SELECT LocationID, COUNT(StationID) AS StationCount, MIN(Altitude) AS MinAlt, MAX(Altitude) AS MaxAlt 
FROM WEATHER_STATION 
GROUP BY LocationID

-- Query 2: Group historical records by station to find total precipitation and average temperature ranges
SELECT StationID, SUM(TotalPrecipitation) AS TotalRain, MIN(AvgTemp) AS LowestTemp, MAX(AvgTemp) AS HighestTemp 
FROM HISTORICAL_RECORD 
GROUP BY StationID

-- Technique 1: Listing tables using INFORMATION_SCHEMA
SELECT TABLE_NAME 
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_TYPE = 'BASE TABLE'

-- Technique 2: Listing tables using sys.tables (SQL Server specific)
SELECT name AS TableName 
FROM sys.tables

-- Technique 3: Listing tables using the system stored procedure
EXEC sp_help

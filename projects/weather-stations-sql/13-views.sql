-- View 1: Geographic Equipment Summary (JOIN View)
CREATE VIEW vw_RegionalEquipmentInventory AS
SELECT 
    L.City, 
    L.Region, 
    WS.StationName, 
    S.SensorType, 
    S.ModelName
FROM LOCATION AS L
INNER JOIN WEATHER_STATION AS WS ON L.LocationID = WS.LocationID
INNER JOIN SENSOR AS S ON WS.StationID = S.StationID

GO

-- View 2: Aggregated Statistics (Summary View)
CREATE VIEW vw_RegionAltitudeStats AS
SELECT 
    Region, 
    COUNT(StationID) AS TotalStations, 
    AVG(Altitude) AS AverageElevation
FROM LOCATION AS L
JOIN WEATHER_STATION AS WS ON L.LocationID = WS.LocationID
GROUP BY Region

GO

-- View 3: Updatable Operational View (WITH CHECK OPTION)
CREATE VIEW vw_ActiveStations AS
SELECT * FROM WEATHER_STATION
WHERE OperatingStatus = 'Active'
WITH CHECK OPTION

GO

EXEC sp_helptext 'vw_RegionalEquipmentInventory'
EXEC sp_helptext 'vw_ActiveStations'

-- TEST 1: High-Volume View Retrieval
SELECT * FROM vw_RegionalEquipmentInventory 
WHERE Region = 'Mediterranean'
ORDER BY City ASC

-- TEST 2: Aggregation Performance
SELECT * FROM vw_RegionAltitudeStats 
WHERE TotalStations > 1

-- TEST 3: Integrity Test (WITH CHECK OPTION Violation)
BEGIN TRY
INSERT INTO vw_ActiveStations (StationID, StationName, StationCode, LocationID, Altitude, OperatingStatus)
VALUES (99, 'Test Station', 'ERR-01', 1, 150, 'Maintenance')
END TRY
BEGIN CATCH
    IF ERROR_NUMBER() <> 550 THROW;
    PRINT 'Expected rejection: station is outside the active view.';
END CATCH;

-- TEST 4: Performance Verification (Actual Execution Plan)
SELECT * FROM WEATHER_STATION 
WHERE StationCode = 'ANT-01'

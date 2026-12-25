-- Example 1: Basic classification of all weather stations
-- Calls the function in the SELECT list to label each station
SELECT StationName, Altitude, dbo.GetAltitudeCategory(Altitude) AS ElevationClassification
FROM WEATHER_STATION

-- Example 2: Filtering stations using the UDF in the WHERE clause
-- Retrieves only stations that the function identifies as 'High Elevation'
SELECT StationName, StationCode, Altitude
FROM WEATHER_STATION
WHERE dbo.GetAltitudeCategory(Altitude) = 'High Elevation'

-- Example 3: Statistical summary using the UDF and GROUP BY
-- Counts how many stations exist within each altitude category defined by the function
SELECT dbo.GetAltitudeCategory(Altitude) AS CategoryLabel, COUNT(*) AS StationCount
FROM WEATHER_STATION
GROUP BY dbo.GetAltitudeCategory(Altitude)

-- Example 4: Sorting results based on the scalar function output
-- Displays stations and sorts them by the alphabetical order of their category
SELECT StationName, Altitude, dbo.GetAltitudeCategory(Altitude) AS Category
FROM WEATHER_STATION
ORDER BY dbo.GetAltitudeCategory(Altitude) ASC

-- Example 5: Using the UDF to identify low elevation stations in a specific region
-- Combines a JOIN with the scalar function for geographical analysis
SELECT WS.StationName, L.City, dbo.GetAltitudeCategory(WS.Altitude) AS Status
FROM WEATHER_STATION AS WS
JOIN LOCATION AS L ON WS.LocationID = L.LocationID
WHERE dbo.GetAltitudeCategory(WS.Altitude) = 'Low Elevation'


-- Example 1: Direct retrieval for a specific station (Antalya Central - ID: 1)
-- Calls the table-valued function to get all hardware assigned to station 1
SELECT * FROM dbo.GetStationSensors(1)

-- Example 2: Filtering the table returned by the function
-- Calls the function for station 2 and filters for only Online sensors
SELECT SensorID, SensorType, ModelName
FROM dbo.GetStationSensors(2)
WHERE SensorStatus = 'Online'

-- Example 3: Joining the UDF result with the Sensor Readings table
-- Retrieves the latest data for all sensors identified by the function for station 1
SELECT GSS.SensorType, GSS.ModelName, SR.ReadingValue, SR.ReadingDateTime
FROM dbo.GetStationSensors(1) AS GSS
JOIN SENSOR_READING AS SR ON GSS.SensorID = SR.SensorID

-- Example 4: Using CROSS APPLY to call the UDF for every station in a region
-- This advanced query calls the table function for each station located in 'Mediterranean'
SELECT WS.StationName, GSS.SensorType, GSS.ModelName
FROM WEATHER_STATION AS WS
JOIN LOCATION AS L ON WS.LocationID = L.LocationID
CROSS APPLY dbo.GetStationSensors(WS.StationID) AS GSS
WHERE L.Region = 'Mediterranean'

-- Example 5: Counting the number of sensors per station using the UDF result
-- Counts the rows in the table returned by the function for a specific station
SELECT COUNT(*) AS SensorCount
FROM dbo.GetStationSensors(3)

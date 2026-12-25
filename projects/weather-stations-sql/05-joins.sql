-- (a) A JOIN combining 2 relations (At least 2 queries) 

-- Query 1: Join weather stations with their locations to display city and country names for each station
SELECT WS.StationName, L.City, L.Country
FROM WEATHER_STATION AS WS
JOIN LOCATION AS L ON WS.LocationID = L.LocationID

-- Query 2: Join sensors with their parent weather stations to list which equipment is installed where
SELECT S.SensorType, S.ModelName, WS.StationName
FROM SENSOR AS S
JOIN WEATHER_STATION AS WS ON S.StationID = WS.StationID


-- (b) A JOIN combining 3 relations (At least 2 queries) 

-- Query 1: Combine sensors, stations, and locations to get a full geographical inventory of all equipment
SELECT S.SensorType, WS.StationName, L.City, L.Region
FROM SENSOR AS S
JOIN WEATHER_STATION AS WS ON S.StationID = WS.StationID
JOIN LOCATION AS L ON WS.LocationID = L.LocationID

-- Query 2: Combine employees, staff assignments, and stations to see which person is assigned to which station
SELECT E.FirstName, E.LastName, WS.StationName, SS.ShiftStart
FROM EMPLOYEE AS E
JOIN STATION_STAFF AS SS ON E.EmployeeID = SS.EmployeeID
JOIN WEATHER_STATION AS WS ON SS.StationID = WS.StationID


-- (c) A LEFT OUTER JOIN (At least 2 queries) 

-- Query 1: List all stations and their alerts, including stations that currently have no active alerts
SELECT WS.StationName, WA.AlertType, WA.SeverityLevel
FROM WEATHER_STATION AS WS
LEFT OUTER JOIN WEATHER_ALERT AS WA ON WS.StationID = WA.StationID

-- Query 2: List all locations and their weather stations, showing cities even if no station is installed there yet
SELECT L.City, WS.StationName
FROM LOCATION AS L
LEFT OUTER JOIN WEATHER_STATION AS WS ON L.LocationID = WS.LocationID


-- (d) A RIGHT OUTER JOIN (At least 2 queries) 

-- Query 1: List all sensors and their reading records, ensuring sensors are shown even if they have not sent data yet
SELECT S.SensorID, S.SensorType, SR.ReadingValue, SR.ReadingDateTime
FROM SENSOR_READING AS SR
RIGHT OUTER JOIN SENSOR AS S ON SR.SensorID = S.SensorID

-- Query 2: List all technicians and their base employee info, identifying which employees do not have technician roles
SELECT T.Specialization, E.FirstName, E.LastName
FROM TECHNICIAN AS T
RIGHT OUTER JOIN EMPLOYEE AS E ON T.EmployeeID = E.EmployeeID


-- (e) A FULL OUTER JOIN (At least 2 queries) 

-- Query 1: Show all alerts and their related broadcasts to identify missed broadcasts or unlinked alerts
SELECT WA.AlertType, PB.Platform, PB.BroadcastTime
FROM WEATHER_ALERT AS WA
FULL OUTER JOIN PUBLIC_BROADCAST AS PB ON WA.AlertID = PB.AlertID

-- Query 2: Show all forecast models and their reports to identify models without reports or reports without a model link
SELECT FM.ModelName, FR.ForecastType, FR.TempPrediction
FROM FORECAST_MODEL AS FM
FULL OUTER JOIN FORECAST_REPORT AS FR ON FM.ModelID = FR.ModelID


-- (f) A CROSS JOIN (At least 2 queries) 

-- Query 1: Generate a testing matrix of every available forecast model against every location in the database
SELECT FM.ModelName, L.City
FROM FORECAST_MODEL AS FM
CROSS JOIN LOCATION AS L

-- Query 2: Match every employee with every weather station for a potential staff rotation audit
SELECT E.FirstName, E.LastName, WS.StationName
FROM EMPLOYEE AS E
CROSS JOIN WEATHER_STATION AS WS


-- (g) A SELF JOIN (At least 2 queries) 

-- Query 1: Match follow-up alerts with their original parent alerts using the recursive relationship link
SELECT A1.AlertType AS FollowUpAlert, A2.AlertType AS OriginalAlert
FROM WEATHER_ALERT AS A1
JOIN WEATHER_ALERT AS A2 ON A1.FollowsAlertID = A2.AlertID

-- Query 2: Find pairs of different locations that share the same region for regional analysis
SELECT L1.City AS City1, L2.City AS City2, L1.Region
FROM LOCATION AS L1
JOIN LOCATION AS L2 ON L1.Region = L2.Region
WHERE L1.LocationID < L2.LocationID

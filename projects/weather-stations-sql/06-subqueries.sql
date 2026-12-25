-- (a) Subqueries (At least 2 queries)

-- Query 1: Find all weather stations located in cities with a population greater than 1 million
SELECT StationName, StationCode
FROM WEATHER_STATION
WHERE LocationID IN (SELECT LocationID FROM LOCATION WHERE Population > 1000000)

-- Query 2: Retrieve all sensors that belong to stations located in 'Antalya'
SELECT SensorType, ModelName
FROM SENSOR
WHERE StationID IN (SELECT StationID FROM WEATHER_STATION WHERE StationName LIKE '%Antalya%')


-- (b) Correlated Subqueries (At least 2 queries)

-- Query 1: Find stations that have at least one sensor of type 'Temperature' recorded in the sensor table
SELECT WS.StationName
FROM WEATHER_STATION AS WS
WHERE EXISTS (
    SELECT 1 
    FROM SENSOR AS S 
    WHERE S.StationID = WS.StationID AND S.SensorType = 'Temperature'
)

-- Query 2: Find employees who are currently registered as technicians in the technician specialization table
SELECT E.FirstName, E.LastName
FROM EMPLOYEE AS E
WHERE EXISTS (
    SELECT 1 
    FROM TECHNICIAN AS T 
    WHERE T.EmployeeID = E.EmployeeID
)


-- (c) UNION (At least 2 queries)

-- Query 1: Create a distinct list of all City names from locations and Station names from weather stations
SELECT City FROM LOCATION
UNION
SELECT StationName FROM WEATHER_STATION

-- Query 2: Combine the list of employee first names and technician specialization titles
SELECT FirstName FROM EMPLOYEE
UNION
SELECT Specialization FROM TECHNICIAN


-- (d) UNION ALL (At least 2 queries)

-- Query 1: List all city names and station names together, including duplicates if any names are identical
SELECT City FROM LOCATION
UNION ALL
SELECT StationName FROM WEATHER_STATION

-- Query 2: Combine first names of all employees and the various types of weather alerts issued
SELECT FirstName FROM EMPLOYEE
UNION ALL
SELECT AlertType FROM WEATHER_ALERT


-- (e) INTERSECT (At least 2 queries)

-- Query 1: Find LocationIDs that are present in both the geographical Location table and the Station table
SELECT LocationID FROM LOCATION
INTERSECT
SELECT LocationID FROM WEATHER_STATION

-- Query 2: Identify employee IDs that appear in both the main employee record and the technician record
SELECT EmployeeID FROM EMPLOYEE
INTERSECT
SELECT EmployeeID FROM TECHNICIAN


-- (f) EXCEPT (At least 2 queries)

-- Query 1: Find all Turkish cities that are NOT in the Mediterranean region
-- This will return cities like Istanbul, Ankara, and Izmir from our 20 tuples
SELECT City FROM LOCATION 
WHERE Country = 'Turkey'
EXCEPT
SELECT City FROM LOCATION 
WHERE Region = 'Mediterranean'

-- Query 2: Find IDs of employees hired after 2020 who are NOT registered as Technicians

-- Query 2: Find IDs of weather stations that have NEVER issued a weather alert
-- This identifies quiet stations that haven't triggered any emergency records
SELECT StationID FROM WEATHER_STATION
EXCEPT
SELECT StationID FROM WEATHER_ALERT

-- (g) NULL Value Handling Techniques

-- (g1) Using ISNULL (At least 2 queries)

-- Query 1: Display station contact numbers and replace NULL values with 'No Phone Listed'
SELECT StationName, ISNULL(ContactNumber, 'No Phone Listed') AS ContactDetail
FROM WEATHER_STATION

-- Query 2: Display alert follow-up IDs and replace NULL with 'Initial Alert' for primary records
SELECT AlertType, ISNULL(CAST(FollowsAlertID AS VARCHAR), 'Initial Alert') AS AlertStatus
FROM WEATHER_ALERT


-- (g2) Using COALESCE (At least 2 queries)

-- Query 1: Show location regions and use COALESCE to display 'Global/Other' if the region field is empty
SELECT City, COALESCE(Region, 'Global/Other') AS RegionInfo
FROM LOCATION

-- Query 2: Check for primary contact; display phone number, if NULL display email, otherwise 'No Contact'
SELECT FirstName, LastName, COALESCE(PhoneNumber, Email, 'No Contact Available') AS ContactMethod
FROM EMPLOYEE


-- (g3) Using CASE (At least 2 queries)

-- Query 1: Use CASE to provide a description of the alert's origin status based on the recursive link
SELECT AlertType, 
    CASE 
        WHEN FollowsAlertID IS NULL THEN 'New Emergency Incident'
        ELSE 'Follow-up to Previous Incident' 
    END AS IncidentCategory
FROM WEATHER_ALERT

-- Query 2: Categorize weather station status with custom display labels for technical reports
SELECT StationName,
    CASE 
        WHEN OperatingStatus = 'Active' THEN 'Operational'
        WHEN OperatingStatus = 'Maintenance' THEN 'Service Mode'
        ELSE 'Offline/Unknown'
    END AS SystemStatus
FROM WEATHER_STATION

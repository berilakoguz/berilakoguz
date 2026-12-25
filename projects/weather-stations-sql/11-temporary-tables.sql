-- Step 1: Create the Local Temporary Relation using CREATE TABLE

CREATE TABLE #StationMaintenance (
    StationID INT NOT NULL,
    MaintenanceDate DATE,
    TechnicianID INT,
    MaintenanceType VARCHAR(100),
    Notes VARCHAR(MAX),
    PRIMARY KEY (StationID, MaintenanceDate)
)

-- Step 2: Manually inserting tuples into the temporary relation

INSERT INTO #StationMaintenance VALUES (1, '2026-05-01', 2, 'Sensor Calibration', 'Routine checkup completed')
INSERT INTO #StationMaintenance VALUES (1, '2026-05-15', 4, 'Hardware Repair', 'Replaced battery unit')
INSERT INTO #StationMaintenance VALUES (2, '2026-05-10', 7, 'Software Update', 'Updated firmware to v2.1')
INSERT INTO #StationMaintenance VALUES (3, '2026-05-12', 9, 'Cleaning', 'Cleaned rain gauge filters')
INSERT INTO #StationMaintenance VALUES (4, '2026-05-05', 2, 'Inspection', 'All systems operational')


-- Retrieve data from tempdb to verify the table definition 
EXEC tempdb.sys.sp_help '#StationMaintenance'

-- Display all inserted tuples from the local temporary relation
SELECT * FROM #StationMaintenance

-- Query 1: Retrieve all maintenance logs for a specific weather station
SELECT * FROM #StationMaintenance 
WHERE StationID = 1

-- Query 2: Filter maintenance activities performed by a specific technician
SELECT MaintenanceDate, MaintenanceType, Notes 
FROM #StationMaintenance 
WHERE TechnicianID = 2

-- Query 3: List records for a specific maintenance category
SELECT StationID, MaintenanceDate, Notes 
FROM #StationMaintenance 
WHERE MaintenanceType = 'Hardware Repair'

-- Query 4: Sort all temporary records by date in descending order
SELECT * FROM #StationMaintenance 
ORDER BY MaintenanceDate DESC

-- Query 5: Count the total number of maintenance tasks recorded in the session
SELECT COUNT(*) AS TotalTasksRecorded 
FROM #StationMaintenance

-- Query 6: Search for specific keywords within the technical notes
SELECT StationID, MaintenanceDate, Notes 
FROM #StationMaintenance 
WHERE Notes LIKE '%battery%'

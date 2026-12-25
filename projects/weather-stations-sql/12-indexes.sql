-- Index 1: Nonclustered Index for geographical filtering
CREATE NONCLUSTERED INDEX IX_Location_RegionCity
ON LOCATION (Region, City)

-- Index 2: Unique Index for data integrity
CREATE UNIQUE INDEX UX_Station_Code
ON WEATHER_STATION (StationCode)

-- Index 3: Composite Index for Time-Series performance
CREATE INDEX IX_SensorReading_TimeValue
ON SENSOR_READING (SensorID, ReadingDateTime DESC)

EXEC sp_helpindex 'WEATHER_STATION'
EXEC sp_helpindex 'LOCATION'

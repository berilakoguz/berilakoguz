-- UDF1: Scalar-valued function to categorize altitude levels
-- This function assigns a descriptive label based on the station elevation
CREATE FUNCTION dbo.GetAltitudeCategory (@Alt INT)
RETURNS VARCHAR(20)
AS
BEGIN
    DECLARE @Category VARCHAR(20)
    
    IF @Alt > 1000
        SET @Category = 'High Elevation'
    ELSE IF @Alt > 200
        SET @Category = 'Mid Elevation'
    ELSE
        SET @Category = 'Low Elevation'
        
    RETURN @Category
END

GO

-- UDF2: Inline table-valued function to retrieve sensor list for a station
-- This function returns a table of all sensors belonging to a specific station ID
CREATE FUNCTION dbo.GetStationSensors (@StationID INT)
RETURNS TABLE
AS
RETURN (
    SELECT SensorID, SensorType, ModelName, SensorStatus
    FROM SENSOR
    WHERE StationID = @StationID
)

GO


EXEC sp_helptext 'GetAltitudeCategory'
EXEC sp_helptext 'GetStationSensors'

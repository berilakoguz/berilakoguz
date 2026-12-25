-- Procedure 1: Retrieves the total number of alerts for a specific station
CREATE PROCEDURE GetTotalAlertsByStation
    @StationID INT,
    @AlertCount INT OUTPUT
AS
BEGIN
    -- Calculate the count of alerts linked to the provided station ID
    SELECT @AlertCount = COUNT(*)
    FROM WEATHER_ALERT
    WHERE StationID = @StationID
END

GO

-- Procedure 2: Calculates the average reading value for a specific sensor category
CREATE PROCEDURE GetAverageValueBySensorType
    @SensorCategory VARCHAR(100),
    @AvgValue DECIMAL(10,2) OUTPUT
AS
BEGIN
    -- Compute the average measurement by joining readings with the sensor catalog
    SELECT @AvgValue = AVG(SR.ReadingValue)
    FROM SENSOR_READING AS SR
    JOIN SENSOR AS S ON SR.SensorID = S.SensorID
    WHERE S.SensorType = @SensorCategory
END

GO


EXEC sp_helptext 'GetTotalAlertsByStation'
EXEC sp_helptext 'GetAverageValueBySensorType'

-- Test Execution for Procedure 1
DECLARE @AlertTotal INT
EXEC GetTotalAlertsByStation @StationID = 1, @AlertCount = @AlertTotal OUTPUT
SELECT @AlertTotal AS [Alert Count for Station 1]

-- Test Execution for Procedure 2
DECLARE @AverageResult DECIMAL(10,2)
EXEC GetAverageValueBySensorType @SensorCategory = 'Temperature', @AvgValue = @AverageResult OUTPUT
SELECT @AverageResult AS [Average Temperature Reading]

-- Query 1: Detailed formatting of station identity and status reports
-- Functions used: LOWER, UPPER, REVERSE, LEN, ASCII, CHAR, REPLICATE, SPACE, TRIM
SELECT 
    LOWER(StationName) AS lowercase_name,
    UPPER(StationName) AS uppercase_name,
    REVERSE(StationName) AS mirrored_name,
    LEN(StationName) AS character_count,
    ASCII(LEFT(StationCode, 1)) AS first_char_ascii,
    CHAR(64) AS at_symbol,
    TRIM('  ' + StationName + '  ') AS trimmed_name,
    REPLICATE('*', 5) + SPACE(2) + StationCode AS formatted_code
FROM WEATHER_STATION

-- Query 2: Advanced data cleaning and text masking for location and status info
-- Using: LTRIM, LEFT, RIGHT, CHARINDEX, SUBSTRING, PATINDEX, REPLACE, STUFF
SELECT 
    LTRIM('    ' + City) AS aligned_city_name,
    LEFT(Country, 3) AS country_short,
    RIGHT(Region, 4) AS region_suffix,
    CHARINDEX('a', City) AS find_char_position,
    SUBSTRING(Region, 1, 4) AS partial_region_text,
    PATINDEX('%[0-9]%', City) AS digit_search_result,
    REPLACE(OperatingStatus, 'Active', 'ONLINE') AS status_label,
    STUFF(StationCode, 1, 3, 'LOC') AS modified_station_identity
FROM LOCATION, WEATHER_STATION
WHERE LOCATION.LocationID = WEATHER_STATION.LocationID

-- Query 1: Extracting date components and verifying data entry formats
-- Using: ISDATE, DAY, MONTH, YEAR
SELECT 
    InstallationDate,
    ISDATE(CAST(InstallationDate AS VARCHAR)) AS valid_date_check,
    DAY(InstallationDate) AS extract_day,
    MONTH(InstallationDate) AS extract_month,
    YEAR(InstallationDate) AS extract_year
FROM SENSOR

-- Query 2: Seniority calculations and operational timing for staff
-- Using: DATENAME, DATEADD, DATEDIFF
SELECT 
    FirstName,
    HireDate,
    DATENAME(MONTH, HireDate) AS month_name_hired,
    DATEADD(DAY, 90, HireDate) AS probation_review_date,
    DATEDIFF(DAY, HireDate, GETDATE()) AS total_days_in_service
FROM EMPLOYEE

-- Query 1: Processing geographical coordinates for spatial analysis
-- Using: ABS, CEILING, FLOOR, ROUND
SELECT 
    Latitude,
    ABS(Latitude) AS absolute_lat,
    CEILING(Latitude) AS ceiling_coord,
    FLOOR(Latitude) AS floor_coord,
    ROUND(Latitude, 1) AS rounded_coord
FROM LOCATION

-- Query 2: Environmental metric processing and unique identifier generation
-- Using: POWER, SQUARE, SQRT, RAND
SELECT 
    ReadingValue,
    POWER(ReadingValue, 2) AS value_to_power,
    SQUARE(ReadingValue) AS value_squared,
    SQRT(ABS(ReadingValue)) AS value_square_root,
    RAND() AS unique_sampling_id
FROM SENSOR_READING

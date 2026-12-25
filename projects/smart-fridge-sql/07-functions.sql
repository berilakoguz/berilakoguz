USE SmartFridgeDB;
GO
-- (a) String Functions: ASCII, CHAR, LTRIM, TRIM, LOWER, UPPER, REVERSE, 
-- LEN, LEFT, RIGHT, CHARINDEX, SUBSTRING, REPLICATE, SPACE, PATINDEX, REPLACE, STUFF.

-- Query 1: Format user details using various string extraction and casing functions.
SELECT 
    UPPER(FirstName) AS UpperFirst,
    LOWER(LastName) AS LowerLast,
    LEN(Email) AS EmailLength,
    REVERSE(FirstName) AS ReversedName,
    LEFT(PhoneNumber, 3) AS PhoneAreaCode,
    RIGHT(PhoneNumber, 4) AS PhoneLast4,
    SUBSTRING(Email, 1, CHARINDEX('@', Email) - 1) AS EmailUsername
FROM [USER]

-- Query 2: Manipulate category names and generate formatted display strings.
SELECT 
    CategoryName,
    REPLACE(CategoryName, 'e', 'E') AS ReplacedE,
    STUFF(CategoryName, 1, 2, 'XX') AS StuffedName,
    PATINDEX('%[aeiou]%', CategoryName) AS FirstVowelPos,
    ASCII(LEFT(CategoryName, 1)) AS AsciiOfFirstChar,
    CHAR(ASCII(LEFT(CategoryName, 1))) AS CharFromAscii,
    REPLICATE('*', 3) + SPACE(1) + TRIM(CategoryName) + SPACE(1) + LTRIM('   ---') AS FormattedString
FROM CATEGORY



-- (b) Date/Time Functions: ISDATE, DAY, MONTH, YEAR, DATENAME, DATEADD, DATEDIFF.
-- Query 3: Analyze food item expiration and added dates.
SELECT 
    Name,
    AddedDate,
    DAY(AddedDate) AS AddDay,
    MONTH(AddedDate) AS AddMonth,
    YEAR(AddedDate) AS AddYear,
    DATENAME(WEEKDAY, AddedDate) AS AddDayName,
    DATEDIFF(DAY, AddedDate, ExpirationDate) AS DaysToSpoil
FROM FOOD_ITEM

-- Query 4: Calculate future dates and validate date strings for fridge installations.
SELECT 
    Brand,
    InstallationDate,
    DATEADD(YEAR, 5, InstallationDate) AS WarrantyExpirationDate,
    -- ISDATE checks if a string is a valid date (returns 1 for true)
    ISDATE(CAST(InstallationDate AS VARCHAR)) AS IsValidDateString 
FROM FRIDGE



-- (c) Math Functions: ABS, CEILING, FLOOR, POWER, SQUARE, SQRT, RAND(), ROUND.
-- (Note: SQL Server uses RAND() for random numbers).

-- Query 5: Perform mathematical rounding and absolute value calculations on Fridge capacities.
SELECT 
    Brand,
    Capacity,
    ROUND(Capacity / 3.0, 2) AS RoundedThird,
    CEILING(Capacity / 3.0) AS CeiledThird,
    FLOOR(Capacity / 3.0) AS FlooredThird,
    ABS(-Capacity) AS AbsoluteCapacityTest
FROM FRIDGE

-- Query 6: Apply advanced mathematical functions to food item amounts.
SELECT 
    Name,
    Amount,
    SQUARE(Amount) AS AmountSquared,
    SQRT(Amount) AS AmountSquareRoot,
    POWER(Amount, 3) AS AmountCubed,
    RAND(CHECKSUM(NEWID())) * Amount AS RandomFractionOfAmount 
FROM FOOD_ITEM

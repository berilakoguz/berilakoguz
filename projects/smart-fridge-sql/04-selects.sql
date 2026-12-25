USE SmartFridgeDB
GO


-- (a) Retrieve all the tuples of a relation. Display all the attribute values.

-- Query 1: Retrieve all registered users in the smart fridge system.
SELECT * 
FROM [USER]

-- Query 2: Retrieve all available smart fridges installed in households.
SELECT * 
FROM FRIDGE

-- (b) Retrieve all the tuples of a relation. Display some but not all attribute values.

-- Query 3: Display only the brand, model, and capacity of fridges.
SELECT Brand, Model, Capacity 
FROM FRIDGE

-- Query 4: Display the names, expiration dates, and amounts of all food items.
SELECT Name, ExpirationDate, Amount 
FROM FOOD_ITEM

-- (c) Retrieve the tuples that satisfy some condition.

-- Query 5: Find all storage areas that are classified as a 'Freezer'.
SELECT FridgeID, AreaName, TargetTemperature 
FROM STORAGE_AREA 
WHERE Type = 'Freezer'

-- Query 6: Find all food items that have more than 3.0 units in the fridge.
SELECT Name, Amount, AddedDate 
FROM FOOD_ITEM 
WHERE Amount > 3.0


-- (d) Retrieve the tuples that satisfy some condition. Query should include the LIKE operator.

-- Query 7: Find all users whose email address is from the domain '@email.com'.
SELECT FirstName, LastName, Email 
FROM [USER] 
WHERE Email LIKE 'user16@example.com%'

-- Query 8: Find categories whose name starts with the letter 'F' (e.g., Food, Fruits, Frozen).
SELECT CategoryID, CategoryName, Description 
FROM CATEGORY 
WHERE CategoryName LIKE 'F%'


-- (e) Retrieve the tuples that satisfy some condition. Output should be sorted on a single attribute.

-- Query 9: List all fridges sorted by their installation date from oldest to newest.
SELECT FridgeID, Brand, Model, InstallationDate 
FROM FRIDGE 
ORDER BY InstallationDate ASC

-- Query 10: List food items that are in fridge number 1, sorted by their expiration date (closest to expire first).
SELECT Name, ExpirationDate, Amount 
FROM FOOD_ITEM 
WHERE FridgeID = 1 
ORDER BY ExpirationDate ASC


-- (f) Retrieve the tuples that satisfy some condition. Output should be sorted on more than one attribute.

-- Query 11: List all storage areas, sorted first by FridgeID (ascending) and then by TargetTemperature (descending).
SELECT FridgeID, AreaName, Type, TargetTemperature 
FROM STORAGE_AREA 
ORDER BY FridgeID ASC, TargetTemperature DESC

-- Query 12: List food items, sorted primarily by CategoryID (ascending) and secondarily by Amount (descending).
SELECT Name, CategoryID, Amount, FridgeID 
FROM FOOD_ITEM 
ORDER BY CategoryID ASC, Amount DESC


-- (g) Retrieve the first 5 tuples of a relation.

-- Query 13: Get the top 5 largest capacity fridges in the system.
SELECT TOP 5 FridgeID, Brand, Model, Capacity 
FROM FRIDGE 
ORDER BY Capacity DESC

-- Query 14: Retrieve the first 5 users registered in the system based on their ID.
SELECT TOP 5 UserID, FirstName, LastName 
FROM [USER] 
ORDER BY UserID ASC


-- (h) Retrieve 20% of the tuples of a relation.

-- Query 15: Retrieve the top 20% of food items that have the highest quantity amount.
SELECT TOP 20 PERCENT Name, Amount, ExpirationDate 
FROM FOOD_ITEM 
ORDER BY Amount DESC

-- Query 16: Retrieve 20% of the categories ordered alphabetically by category name.
SELECT TOP 20 PERCENT CategoryID, CategoryName 
FROM CATEGORY 
ORDER BY CategoryName ASC


-- (i) Implement a query that groups a relation on a specific attribute, and applies SUM, COUNT, MIN, MAX aggregate functions on each group.
-- Query 17: Group storage areas by their 'Type' (Shelf, Drawer, Freezer) and calculate aggregate statistics for their capacities.
SELECT Type, 
       COUNT(AreaName) AS TotalAreas, 
       SUM(MaxCapacity) AS TotalCapacity, 
       MIN(TargetTemperature) AS ColdestTemp, 
       MAX(TargetTemperature) AS WarmestTemp 
FROM STORAGE_AREA 
GROUP BY Type

-- Query 18: Group food items by the Fridge they are stored in, showing the total amount, item count, earliest added date, and furthest expiration date.
SELECT FridgeID, 
       COUNT(ItemID) AS NumberOfItems, 
       SUM(Amount) AS TotalFoodAmount, 
       MIN(AddedDate) AS EarliestItemAdded, 
       MAX(ExpirationDate) AS FurthestExpiration 
FROM FOOD_ITEM 
GROUP BY FridgeID



-- (j) List all the relations you have created in your database using all three techniques you have learned.
-- Technique 1: Querying INFORMATION_SCHEMA.TABLES
SELECT TABLE_NAME 
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_TYPE = 'BASE TABLE'

-- Technique 2: Querying the sys.tables catalog view
SELECT name AS TableName 
FROM sys.tables

-- Technique 3: Using the system stored procedure (sp_tables)
EXEC sp_tables @table_type = "'TABLE'"

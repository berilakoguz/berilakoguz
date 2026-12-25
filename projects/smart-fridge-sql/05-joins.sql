USE SmartFridgeDB;
GO

-- (a) A JOIN combining 2 relations (INNER JOIN).

-- Query 1: Join FOOD_ITEM and CATEGORY to display food names alongside their category names.
SELECT F.Name AS FoodName, F.Amount, C.CategoryName
FROM FOOD_ITEM F
JOIN CATEGORY C ON F.CategoryID = C.CategoryID

-- Query 2: Join USER and MANAGES to see which UserIDs are managing fridges.
SELECT U.FirstName, U.LastName, M.FridgeID
FROM [USER] U
JOIN MANAGES M ON U.UserID = M.UserID


-- (b) A JOIN combining 3 relations.

-- Query 3: Combine USER, MANAGES, and FRIDGE to see the full names of users and the brands of fridges they manage.
SELECT U.FirstName, U.LastName, F.Brand, F.Model
FROM [USER] U
JOIN MANAGES M ON U.UserID = M.UserID
JOIN FRIDGE F ON M.FridgeID = F.FridgeID

-- Query 4: Combine FOOD_ITEM, STORAGE_AREA, and FRIDGE to see exactly which fridge brand holds which food item and in what area.
SELECT FI.Name AS FoodName, SA.AreaName, FR.Brand AS FridgeBrand
FROM FOOD_ITEM FI
JOIN STORAGE_AREA SA ON FI.FridgeID = SA.FridgeID AND FI.AreaName = SA.AreaName
JOIN FRIDGE FR ON SA.FridgeID = FR.FridgeID


-- (c) A LEFT OUTER JOIN.


-- Query 5: Retrieve all Categories and any matching Food Items. Categories with no food items will still be displayed with NULL values.
SELECT C.CategoryName, F.Name AS FoodName
FROM CATEGORY C
LEFT OUTER JOIN FOOD_ITEM F ON C.CategoryID = F.CategoryID

-- Query 6: Retrieve all Users and their Waste Reports if they have any. Users without reports will show NULL for report details.
SELECT U.FirstName, U.LastName, W.TotalWasteAmount, W.ReportPeriod
FROM [USER] U
LEFT OUTER JOIN WASTE_REPORT W ON U.UserID = W.UserID


-- (d) A RIGHT OUTER JOIN.

-- Query 7: Retrieve all Storage Areas and any Food Items inside them. Ensures all storage areas are listed even if they are empty.
SELECT F.Name AS FoodName, F.Amount, SA.AreaName, SA.Type
FROM FOOD_ITEM F
RIGHT OUTER JOIN STORAGE_AREA SA ON F.FridgeID = SA.FridgeID AND F.AreaName = SA.AreaName;

-- Query 8: Retrieve all Fridges and any Sensor data attached to them. Ensures we see all fridges even if no sensor is installed yet.
SELECT S.SensorType, S.BatteryStatus, F.Brand, F.Capacity
FROM SENSOR S
RIGHT OUTER JOIN FRIDGE F ON S.FridgeID = F.FridgeID;


-- (e) A FULL OUTER JOIN.


-- Query 9: Combine FOOD_ITEM and CONSUMPTION_LOG to see all foods and all logs, matching them where possible, and showing NULLs where unmatched.
SELECT F.Name, F.ExpirationDate, C.ActionType, C.Quantity
FROM FOOD_ITEM F
FULL OUTER JOIN CONSUMPTION_LOG C ON F.ItemID = C.ItemID;

-- Query 10: Combine RECIPE and RECIPE_SUGGESTS to see all recipes and all suggestion mappings, ensuring no orphaned records are hidden.
SELECT R.Title, R.DifficultyLevel, RS.ItemID
FROM RECIPE R
FULL OUTER JOIN RECIPE_SUGGESTS RS ON R.RecipeID = RS.RecipeID;


-- (f) A CROSS JOIN.


-- Query 11: Create a combination matrix of all Users and all Fridges. Useful for assigning new fridge management permissions to users.
SELECT U.FirstName, U.LastName, F.Brand, F.Model
FROM [USER] U
CROSS JOIN FRIDGE F

-- Query 12: Create a combination matrix of all Categories and all Storage Areas. Useful for checking all possible storage configurations for categories.
SELECT C.CategoryName, SA.AreaName
FROM CATEGORY C
CROSS JOIN STORAGE_AREA SA


-- (g) A SELF JOIN (Makes sense for our recursive Category structure).


-- Query 13: Join the CATEGORY table to itself to display Subcategories alongside their Parent Category names.
SELECT SubCat.CategoryName AS SubCategory, ParentCat.CategoryName AS ParentCategory
FROM CATEGORY SubCat
JOIN CATEGORY ParentCat ON SubCat.ParentCategoryID = ParentCat.CategoryID

-- Query 14: Join the STORAGE_AREA table to itself to find different storage areas within the exact same Fridge that have the same target temperature.
SELECT S1.AreaName AS Area1, S2.AreaName AS Area2, S1.TargetTemperature, S1.FridgeID
FROM STORAGE_AREA S1
JOIN STORAGE_AREA S2 ON S1.FridgeID = S2.FridgeID AND S1.TargetTemperature = S2.TargetTemperature AND S1.AreaName <> S2.AreaName

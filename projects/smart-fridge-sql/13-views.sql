USE SmartFridgeDB
GO

-- =========================================================================
-- A. CREATE VIEW WITH A JOIN
-- Info: Creating a view that joins Food Items with their respective Categories
-- =========================================================================
CREATE VIEW vw_FoodCategoryDetails AS
SELECT 
    F.ItemID, 
    F.Name AS FoodName, 
    F.Amount, 
    F.CategoryID, 
    C.CategoryName
FROM FOOD_ITEM F
JOIN CATEGORY C ON F.CategoryID = C.CategoryID
GO

PRINT 'View vw_FoodCategoryDetails created successfully'
GO

-- =========================================================================
-- B. INSERT THROUGH THE VIEW AND CLEAN UP THE BASE TABLE (WITH TESTS)
-- =========================================================================

-- Step 1: Test - Show the view before INSERT
PRINT '--- VIEW CONTENTS BEFORE INSERT ---'
SELECT TOP 5 * FROM vw_FoodCategoryDetails ORDER BY ItemID DESC
GO

-- Step 2: 1 INSERT Statement
-- Info: Adding a new food item through the View
-- (Allowed because all updated columns belong to a single base table: FOOD_ITEM)
INSERT INTO vw_FoodCategoryDetails (ItemID, FoodName, Amount, CategoryID)
VALUES (99, 'Watermelon', 5.0, 6)


GO

-- Step 3: Test - Verify the INSERT was successful
PRINT '--- VIEW CONTENTS AFTER INSERT ---'
SELECT * FROM vw_FoodCategoryDetails WHERE ItemID = 99
GO

-- Delete through the base table. SQL Server rejects DELETE through this join view.
DELETE FROM FOOD_ITEM WHERE ItemID = 99 AND Name = 'Watermelon'
GO
-- C. AT LEAST 2 QUERIES ON THE VIEW
-- =========================================================================

-- Query 1: Find food items with an amount strictly greater than 3.0
PRINT '--- QUERY 1 RESULTS ---'
SELECT FoodName, Amount, CategoryName 
FROM vw_FoodCategoryDetails 
WHERE Amount > 3.0
ORDER BY Amount DESC
GO

-- Query 2: Group the View to count total food items in each category
PRINT '--- QUERY 2 RESULTS ---'
SELECT CategoryName, COUNT(ItemID) AS TotalItemsInCategory
FROM vw_FoodCategoryDetails
GROUP BY CategoryName
ORDER BY TotalItemsInCategory DESC
GO

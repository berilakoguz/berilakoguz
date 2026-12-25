USE SmartFridgeDB;
GO

CREATE FUNCTION udf_DaysUntilExpiration (@TargetItemID INT)
RETURNS INT
AS
BEGIN
    DECLARE @DaysLeft INT
    
    -- Calculate the difference in days between today and the expiration date
    SELECT @DaysLeft = DATEDIFF(DAY, GETDATE(), ExpirationDate)
    FROM FOOD_ITEM
    WHERE ItemID = @TargetItemID
    
    RETURN @DaysLeft
END;
GO


CREATE FUNCTION udf_GetItemsByCategory (@TargetCategoryID INT)
RETURNS TABLE
AS
RETURN (
    -- Directly returns the result set of this JOIN query
    SELECT F.ItemID, F.Name AS FoodName, F.Amount, C.CategoryName, F.ExpirationDate
    FROM FOOD_ITEM F
    JOIN CATEGORY C ON F.CategoryID = C.CategoryID
    WHERE F.CategoryID = @TargetCategoryID
)
GO

-- OUTPUT 18: Definitions of UDFs
EXEC sp_helptext 'udf_DaysUntilExpiration';
EXEC sp_helptext 'udf_GetItemsByCategory';
-- OUTPUT 19: Queries calling the UDFs

-- Calling UDF 1 (Scalar): Let's see how many days are left for Item 1 (Milk) and Item 3 (Tomatoes)
SELECT 
    Name, 
    ExpirationDate, 
    dbo.udf_DaysUntilExpiration(ItemID) AS DaysRemaining 
FROM FOOD_ITEM
WHERE ItemID IN (1, 3);

-- Calling UDF 2 (Table-Valued): Let's get all items that belong to Category 2 (Dairy)
SELECT * 
FROM dbo.udf_GetItemsByCategory(2);

-- ============================================================================
-- 1. Queries using udf_DaysUntilExpiration (Scalar Function)
-- ============================================================================

-- SCENARIO A: Consumption Priority Warning System
-- Uses the scalar UDF to calculate days remaining for each food item.
-- Categorizes the consumption urgency based on the remaining days using a CASE statement.
SELECT 
    ItemID,
    Name AS FoodName,
    ExpirationDate,
    dbo.udf_DaysUntilExpiration(ItemID) AS DaysRemaining,
    CASE 
        WHEN dbo.udf_DaysUntilExpiration(ItemID) < 0 THEN 'ATTENTION: Expired!'
        WHEN dbo.udf_DaysUntilExpiration(ItemID) BETWEEN 0 AND 3 THEN 'Consume Urgently'
        WHEN dbo.udf_DaysUntilExpiration(ItemID) BETWEEN 4 AND 7 THEN 'Consume Soon'
        ELSE 'Fresh'
    END AS ConsumptionStatus
FROM FOOD_ITEM
ORDER BY DaysRemaining ASC;

-- SCENARIO B: Listing Only Expired Items
-- Filters the FOOD_ITEM table to find items that are already expired.
-- It uses the scalar UDF in the WHERE clause to check for negative remaining days.
SELECT 
    FridgeID,
    AreaName,
    Name AS ExpiredFoodName,
    Amount,
    ExpirationDate
FROM FOOD_ITEM
WHERE dbo.udf_DaysUntilExpiration(ItemID) < 0;


-- ============================================================================
-- 2. Queries using udf_GetItemsByCategory (Table-Valued Function)
-- ============================================================================

-- SCENARIO C: Joining the TVF result with other tables
-- Retrieves all items in the 'Vegetables' category (CategoryID = 3) using the TVF.
-- Joins the result with FOOD_ITEM and [USER] tables to display the name and contact info of the user who added the item.
SELECT 
    Veg.FoodName, 
    Veg.Amount, 
    Veg.CategoryName,
    U.FirstName + ' ' + U.LastName AS AddedByUser,
    U.PhoneNumber
FROM dbo.udf_GetItemsByCategory(3) AS Veg
JOIN FOOD_ITEM F ON Veg.ItemID = F.ItemID 
JOIN [USER] U ON F.UserID = U.UserID;

-- SCENARIO D: Category-Based Total Stock Calculation
-- Calculates the total number of unique items and the total stock amount for 'Beverages' (CategoryID = 5).
-- Uses the Table-Valued Function as the base dataset for the aggregation (COUNT and SUM).
SELECT 
    CategoryName,
    COUNT(ItemID) AS TotalUniqueItems,
    SUM(Amount) AS TotalStockAmount
FROM dbo.udf_GetItemsByCategory(5)
GROUP BY CategoryName;


-- ============================================================================
-- 3. Advanced Queries: Combining Functions and Advanced Techniques
-- ============================================================================

-- SCENARIO E: Dynamic Category Querying using CROSS APPLY
-- Dynamically fetches food items for all subcategories using CROSS APPLY.
-- The TVF is executed for each category row where ParentCategoryID is not null.
-- This effectively joins the CATEGORY table with the dynamic results of the TVF.
SELECT 
    C.CategoryName AS RequestedCategory,
    Items.FoodName,
    Items.Amount,
    Items.ExpirationDate
FROM CATEGORY C
CROSS APPLY dbo.udf_GetItemsByCategory(C.CategoryID) AS Items
WHERE C.ParentCategoryID IS NOT NULL 
ORDER BY C.CategoryName, Items.ExpirationDate;

-- SCENARIO F: Using Both UDFs in a Single Query
-- First, it retrieves all 'Meat' items (CategoryID = 4) using the Table-Valued Function.
-- Then, it filters the result using the scalar UDF to only show meats expiring within 5 days or less.
SELECT 
    MeatList.FoodName,
    MeatList.Amount,
    MeatList.CategoryName,
    dbo.udf_DaysUntilExpiration(MeatList.ItemID) AS DaysUntilSpoil
FROM dbo.udf_GetItemsByCategory(4) AS MeatList
WHERE dbo.udf_DaysUntilExpiration(MeatList.ItemID) <= 5 
ORDER BY DaysUntilSpoil ASC;

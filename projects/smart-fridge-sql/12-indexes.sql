-- The schema already declares the primary key NONCLUSTERED.
CREATE CLUSTERED INDEX CIX_WasteReport_Date 
ON WASTE_REPORT(GenerationDate);
PRINT 'Clustered Index CIX_WasteReport_Date created successfully.'
GO

-- =========================================================================
-- 2. NONCLUSTERED INDEX
-- Info: Creating a non-clustered index on food names to speed up search queries.
-- =========================================================================
CREATE NONCLUSTERED INDEX NCIX_FoodItem_Name 
ON FOOD_ITEM(Name)
PRINT 'NonClustered Index NCIX_FoodItem_Name created successfully.'
GO

-- =========================================================================
-- 3. UNIQUE INDEX
-- Info: A unique index to guarantee that category names cannot be duplicated.
-- =========================================================================
CREATE UNIQUE INDEX UIX_Category_Name 
ON CATEGORY(CategoryName)
PRINT 'Unique Index UIX_Category_Name created successfully.'
GO

USE SmartFridgeDB
GO

-- =========================================================================
-- INDEX TEST QUERIES (İndeks Test Sorguları)
-- =========================================================================

-- 1. Test for Clustered Index (CIX_WasteReport_Date)
INSERT INTO WASTE_REPORT (ReportID, GenerationDate, TotalMoneySpent, TotalWasteAmount, ReportPeriod, UserID)
VALUES (101, '2026-05-15', 150.50, 12.00, 'May 2026', 1)
GO

SELECT ReportID, GenerationDate, TotalWasteAmount, ReportPeriod
FROM WASTE_REPORT
WHERE GenerationDate >= '2026-05-01'
ORDER BY GenerationDate DESC
GO

-- =========================================================================
-- 2. Test for NonClustered Index (NCIX_FoodItem_Name)
SELECT ItemID, Name, Amount, ExpirationDate
FROM FOOD_ITEM
WHERE Name = 'Tomatoes'
GO

-- =========================================================================
-- 3. Test for Unique Index (UIX_Category_Name)

SELECT CategoryID, CategoryName, TargetStorageTemp
FROM CATEGORY
WHERE CategoryName = 'Dairy'
GO

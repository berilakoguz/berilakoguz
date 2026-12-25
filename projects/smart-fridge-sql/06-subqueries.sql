USE SmartFridgeDB;
GO
-- (a) A Subquery (Uncorrelated)
-- Query 1: Find food items whose amount is greater than the average amount of all food items in the fridge.
SELECT Name, Amount 
FROM FOOD_ITEM 
WHERE Amount > (SELECT AVG(Amount) FROM FOOD_ITEM)

-- Query 2: Find the first and last names of users who manage a fridge that has a capacity greater than 500.
SELECT FirstName, LastName 
FROM [USER] 
WHERE UserID IN (
    SELECT UserID 
    FROM MANAGES 
    WHERE FridgeID IN (
        SELECT FridgeID 
        FROM FRIDGE 
        WHERE Capacity > 500
    )
)


-- (b) A Correlated Subquery
-- Query 3: Find food items that have an amount greater than the average amount of items WITHIN THEIR SPECIFIC CATEGORY.
SELECT F1.Name, F1.Amount, F1.CategoryID 
FROM FOOD_ITEM F1 
WHERE F1.Amount > (
    SELECT AVG(F2.Amount) 
    FROM FOOD_ITEM F2 
    WHERE F1.CategoryID = F2.CategoryID
)

-- Query 4: List all fridges that currently contain at least one food item with an amount less than 2.0.
SELECT Brand, Model 
FROM FRIDGE F 
WHERE EXISTS (
    SELECT 1 
    FROM FOOD_ITEM FI 
    WHERE FI.FridgeID = F.FridgeID AND FI.Amount < 2.0
)


-- (c) UNION
-- Query 5: Get a combined, distinct list of all User IDs and all Food Item IDs (just as an example of combining two INT sets).
SELECT UserID AS ID_List FROM [USER]
UNION
SELECT ItemID FROM FOOD_ITEM

-- Query 6: List distinct names of food items and category names in one single column.
SELECT Name AS GeneralNames FROM FOOD_ITEM
UNION
SELECT CategoryName FROM CATEGORY;


-- (d) UNION ALL
-- Query 7: Get a combined list of all User IDs and all Food Item IDs INCLUSIVE OF DUPLICATES.
SELECT UserID AS ID_List FROM [USER]
UNION ALL
SELECT ItemID FROM FOOD_ITEM

-- Query 8: List names of food items and category names in one single column, preserving any potential duplicates.
SELECT Name AS GeneralNames FROM FOOD_ITEM
UNION ALL
SELECT CategoryName FROM CATEGORY

-- (e) INTERSECT
-- Query 9: Find UserIDs that exist in the base USER table AND also exist in the ADMIN table (Essentially finding who the admins are).
SELECT UserID FROM [USER]
INTERSECT
SELECT UserID FROM ADMIN

-- Query 10: Find CategoryIDs that are present in the CATEGORY table AND are actively being used in the FOOD_ITEM table.
SELECT CategoryID FROM CATEGORY
INTERSECT
SELECT CategoryID FROM FOOD_ITEM

-- (f) EXCEPT
-- Query 11: Find UserIDs that exist in the base USER table but DO NOT exist in the ADMIN table (Finding strictly regular users).
SELECT UserID FROM [USER]
EXCEPT
SELECT UserID FROM ADMIN
where UserId<5

-- Query 12: Find CategoryIDs that exist in the system but have NO food items currently assigned to them.
SELECT CategoryID FROM CATEGORY
EXCEPT
SELECT CategoryID FROM FOOD_ITEM

-- (g) A query that checks whether an attribute value is NULL, if so displays text.
-- (g1) Using ISNULL

-- Query 13: Display Category descriptions. If the description is NULL, show 'No description provided'.
SELECT CategoryName, ISNULL(Description, 'No description provided') AS CategoryDescription 
FROM CATEGORY

-- Query 14: Check SystemNotes in the SENSOR_LOG. If NULL, display 'Normal Operation'.
-- (Assuming we had data in SENSOR_LOG, this safely handles empty notes).
SELECT LogTimestamp, ISNULL(SystemNotes, 'Normal Operation') AS Notes 
FROM SENSOR_LOG


-- (g2) Using COALESCE
-- Query 15: Display Category descriptions. COALESCE returns the first non-null value.
SELECT CategoryName, COALESCE(Description, 'Description Not Available') AS CategoryDescription 
FROM CATEGORY

-- Query 16: Check ReasonForWaste in CONSUMPTION_LOG. If no reason is given, mark it as 'Not Specified'.
SELECT ActionDate, COALESCE(ReasonForWaste, 'Not Specified') AS WasteReason 
FROM CONSUMPTION_LOG


-- (g3) Using CASE
-- Query 17: Use a CASE statement to elegantly handle NULL ParentCategoryIDs (identifying Root Categories).
SELECT CategoryName, 
       CASE 
           WHEN ParentCategoryID IS NULL THEN 'This is a ROOT Category'
           ELSE 'This is a SUB-Category'
       END AS CategoryHierarchyLevel
FROM CATEGORY

-- Query 18: Use a CASE statement to check for NULL descriptions and provide alternative text based on conditions.
SELECT CategoryName, 
       CASE 
           WHEN Description IS NULL THEN 'Missing Info - Please Update'
           ELSE Description 
       END AS DetailedDescription
FROM CATEGORY

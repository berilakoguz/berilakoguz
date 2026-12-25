USE SmartFridgeDB;
GO


SELECT 
    U.FirstName + ' ' + U.LastName AS OwnerName,
    F.Brand AS FridgeBrand,
    FI.Name AS FoodName,
    FI.Amount,
    FI.AreaName
INTO #TempFridgeInventory
FROM [USER] U
JOIN MANAGES M ON U.UserID = M.UserID
JOIN FRIDGE F ON M.FridgeID = F.FridgeID
JOIN FOOD_ITEM FI ON F.FridgeID = FI.FridgeID

PRINT 'Local Temporary Relation #TempFridgeInventory created successfully with data.';
GO


SELECT OwnerName, FoodName, Amount, AreaName
FROM #TempFridgeInventory
WHERE Amount > 2.0
ORDER BY Amount DESC;


SELECT OwnerName, COUNT(FoodName) AS TotalItemsStored
FROM #TempFridgeInventory
GROUP BY OwnerName;


DROP TABLE #TempFridgeInventory;

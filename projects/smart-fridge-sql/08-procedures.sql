USE SmartFridgeDB;
GO


-- STORED PROCEDURE 1: sp_CheckFoodExpiration
-- Logic: Checks a specific fridge for food items that will expire within a 
-- given number of days. It outputs the total count of those expiring items.

CREATE PROCEDURE sp_CheckFoodExpiration
    @TargetFridgeID INT,          -- INPUT: The ID of the fridge to check
    @DaysThreshold INT,           -- INPUT: Number of days threshold for expiration warning
    @ExpiringItemCount INT OUTPUT -- OUTPUT: Returns the total count of items expiring soon
AS
BEGIN
    -- 1. Initialize the output variable to 0
    SET @ExpiringItemCount = 0

    -- 2. Select and display the details of the items that are expiring within the given threshold
    SELECT Name, Amount, ExpirationDate, AreaName
    FROM FOOD_ITEM
    WHERE FridgeID = @TargetFridgeID
      AND DATEDIFF(DAY, GETDATE(), ExpirationDate) <= @DaysThreshold
      AND DATEDIFF(DAY, GETDATE(), ExpirationDate) >= 0

    -- 3. Calculate the total count of those items and assign it to the OUTPUT variable
    SELECT @ExpiringItemCount = COUNT(*)
    FROM FOOD_ITEM
    WHERE FridgeID = @TargetFridgeID
      AND DATEDIFF(DAY, GETDATE(), ExpirationDate) <= @DaysThreshold
      AND DATEDIFF(DAY, GETDATE(), ExpirationDate) >= 0
END;
GO

-- STORED PROCEDURE 2: sp_LogFoodConsumption
-- Logic: Deducts a consumed quantity from a specific food item's amount. 
-- It updates the food item, creates a consumption log, and returns the remaining amount.

CREATE PROCEDURE sp_LogFoodConsumption
    @TargetItemID INT,                    -- INPUT: The ID of the food item being consumed
    @ConsumedQuantity DECIMAL(10,2),      -- INPUT: How much of the item is being consumed
    @RemainingAmount DECIMAL(10,2) OUTPUT -- OUTPUT: Returns the amount left after consumption
AS
BEGIN
    -- 1. Declare a local variable to hold the current amount of the food item
    DECLARE @CurrentAmount DECIMAL(10,2)

    -- 2. Retrieve the current amount from the database
    SELECT @CurrentAmount = Amount
    FROM FOOD_ITEM
    WHERE ItemID = @TargetItemID

    -- 3. Check if we have enough amount in the fridge to consume
    IF @CurrentAmount >= @ConsumedQuantity
    BEGIN
        -- 3a. Calculate the new remaining amount
        SET @RemainingAmount = @CurrentAmount - @ConsumedQuantity;

        -- 3b. Update the FOOD_ITEM table with the new reduced amount
        UPDATE FOOD_ITEM
        SET Amount = @RemainingAmount
        WHERE ItemID = @TargetItemID

        -- 3c. Insert a record into the CONSUMPTION_LOG to track this action
        -- Using ISNULL(MAX(LogID), 0) + 1 to automatically generate a new unique LogID
        INSERT INTO CONSUMPTION_LOG (LogID, ActionType, ActionDate, Quantity, ItemID)
        SELECT ISNULL(MAX(LogID), 0) + 1, 'Consumed', GETDATE(), @ConsumedQuantity, @TargetItemID
        FROM CONSUMPTION_LOG
        
        PRINT 'Success: Consumption successfully logged and amounts updated.'
    END
    ELSE
    BEGIN
        -- 4. If trying to consume more than available, set remaining to current and print error
        SET @RemainingAmount = @CurrentAmount;
        PRINT 'Error: Cannot consume more than the available amount in the fridge.'
    END
END
GO

-- OUTPUT 16: Definition of Stored Procedures using sp_helptext
EXEC sp_helptext 'sp_CheckFoodExpiration'
EXEC sp_helptext 'sp_LogFoodConsumption'


-- OUTPUT 17: Executing the Stored Procedures

-- Executing SP 1: Check for items expiring within the next 300 days in Fridge 1
DECLARE @ExpCount INT;
PRINT '--- Executing sp_CheckFoodExpiration ---'
EXEC sp_CheckFoodExpiration 
    @TargetFridgeID = 1, 
    @DaysThreshold = 300, 
    @ExpiringItemCount = @ExpCount OUTPUT
SELECT @ExpCount AS 'Total Items Expiring Soon (OUTPUT Variable)'

GO

-- Executing SP 2: Log the consumption of 0.5 units of Item 1 (Milk)
DECLARE @RemAmount DECIMAL(10,2);
PRINT '--- Executing sp_LogFoodConsumption ---'
EXEC sp_LogFoodConsumption 
    @TargetItemID = 1,           -- We inserted 'Milk 1L' as ItemID 1 earlier
    @ConsumedQuantity = 0.5,     -- Drinking 0.5 units of milk
    @RemainingAmount = @RemAmount OUTPUT;
SELECT @RemAmount AS 'Remaining Milk Amount (OUTPUT Variable)'

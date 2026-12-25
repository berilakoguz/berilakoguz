-- 1. [USER] Tablosu (15 Kayıt)
INSERT INTO [USER] (UserID, FirstName, LastName, Email, PhoneNumber) VALUES
(1, 'Demo', 'User1', 'user1@example.com', '000-0001'),
(2, 'Demo', 'User2', 'user2@example.com', '000-0002'),
(3, 'Demo', 'User3', 'user3@example.com', '000-0003'),
(4, 'Demo', 'User4', 'user4@example.com', '000-0004'),
(5, 'Demo', 'User5', 'user5@example.com', '000-0005'),
(6, 'Demo', 'User6', 'user6@example.com', '000-0006'),
(7, 'Demo', 'User7', 'user7@example.com', '000-0007'),
(8, 'Demo', 'User8', 'user8@example.com', '000-0008'),
(9, 'Demo', 'User9', 'user9@example.com', '000-0009'),
(10, 'Demo', 'User10', 'user10@example.com', '000-0010'),
(11, 'Demo', 'User11', 'user11@example.com', '000-0011'),
(12, 'Demo', 'User12', 'user12@example.com', '000-0012'),
(13, 'Demo', 'User13', 'user13@example.com', '000-0013'),
(14, 'Demo', 'User14', 'user14@example.com', '000-0014'),
(15, 'Demo', 'User15', 'user15@example.com', '000-0015');

-- 2. ADMIN Tablosu (15 Kayıt)
INSERT INTO ADMIN (UserID, AdminRole, SystemPrivileges, LastLoginDate, SecurityClearance, AssignedDepartment) VALUES
(1, 'SuperAdmin', 'All', '2026-05-01 08:30:00', 5, 'IT'),
(2, 'SystemAdmin', 'ManageFridges, ManageUsers', '2026-05-02 09:15:00', 4, 'Operations'),
(3, 'Moderator', 'ViewReports, ManageContent', '2026-05-03 10:00:00', 3, 'Support'),
(4, 'SupportAdmin', 'ResetPasswords, ViewLogs', '2026-05-01 11:20:00', 2, 'Customer Service'),
(5, 'DataAdmin', 'ViewSensors, ExportData', '2026-05-02 14:45:00', 4, 'Analytics'),
(6, 'SystemAdmin', 'ManageFridges, ManageUsers', '2026-04-28 16:30:00', 4, 'Operations'),
(7, 'Moderator', 'ViewReports, ManageContent', '2026-04-29 09:00:00', 3, 'Support'),
(8, 'SupportAdmin', 'ResetPasswords, ViewLogs', '2026-05-01 13:10:00', 2, 'Customer Service'),
(9, 'DataAdmin', 'ViewSensors, ExportData', '2026-05-03 11:15:00', 4, 'Analytics'),
(10, 'SuperAdmin', 'All', '2026-05-03 15:00:00', 5, 'IT'),
(11, 'SystemAdmin', 'ManageFridges, ManageUsers', '2026-05-02 12:00:00', 4, 'Operations'),
(12, 'Moderator', 'ViewReports, ManageContent', '2026-05-01 10:30:00', 3, 'Support'),
(13, 'SupportAdmin', 'ResetPasswords, ViewLogs', '2026-05-03 14:20:00', 2, 'Customer Service'),
(14, 'DataAdmin', 'ViewSensors, ExportData', '2026-05-02 16:45:00', 4, 'Analytics'),
(15, 'Moderator', 'ViewReports, ManageContent', '2026-05-03 17:30:00', 3, 'Support');

-- 3. REGULAR_USER Tablosu (15 Kayıt)
INSERT INTO REGULAR_USER (UserID, DisplayName, HouseholdRole, NotificationPreference, DietaryRestriction, AccountStatus) VALUES
(1, 'User 1', 'Parent', 'Email, Push', 'None', 'Active'),
(2, 'User 2', 'Parent', 'Push', 'Vegetarian', 'Active'),
(3, 'User 3', 'Child', 'None', 'Nut Allergy', 'Active'),
(4, 'User 4', 'Roommate', 'Email', 'Vegan', 'Active'),
(5, 'User 5', 'Roommate', 'Push', 'None', 'Active'),
(6, 'User 6', 'Parent', 'Email, SMS', 'Gluten Free', 'Active'),
(7, 'User 7', 'Child', 'Push', 'None', 'Active'),
(8, 'User 8', 'Roommate', 'Email', 'Lactose Intolerant', 'Active'),
(9, 'User 9', 'Parent', 'SMS', 'None', 'Active'),
(10, 'User 10', 'Child', 'None', 'Pescatarian', 'Active'),
(11, 'User 11', 'Roommate', 'Push', 'None', 'Suspended'),
(12, 'User 12', 'Parent', 'Email, Push', 'Keto', 'Active'),
(13, 'User 13', 'Child', 'Push', 'None', 'Active'),
(14, 'User 14', 'Roommate', 'Email', 'None', 'Active'),
(15, 'User 15', 'Parent', 'SMS, Push', 'Paleo', 'Active');

-- 4. FRIDGE Tablosu (15 Kayıt)
INSERT INTO FRIDGE (FridgeID, Brand, Model, Capacity, InstallationDate) VALUES
(1, 'Samsung', 'FamilyHub', 600.0, '2025-01-10'),
(2, 'LG', 'InstaView', 550.0, '2025-02-15'),
(3, 'Bosch', 'Serie 6', 500.0, '2024-11-20'),
(4, 'Beko', 'ProSmart', 450.0, '2025-03-01'),
(5, 'Siemens', 'iQ500', 520.0, '2023-12-05'),
(6, 'Vestel', 'Retro', 400.0, '2024-08-14'),
(7, 'Arçelik', 'Imperium', 650.0, '2025-04-10'),
(8, 'Whirlpool', 'W-Collection', 580.0, '2024-05-22'),
(9, 'Profilo', 'Maxi', 480.0, '2023-10-30'),
(10, 'Gorenje', 'OraIto', 420.0, '2025-01-25'),
(11, 'Smeg', 'FAB50', 460.0, '2024-07-11'),
(12, 'Miele', 'MasterCool', 620.0, '2025-05-05'),
(13, 'Haier', 'Cube', 540.0, '2023-11-18'),
(14, 'Franke', 'Skyscraper', 490.0, '2024-09-09'),
(15, 'Grundig', 'Natura', 430.0, '2025-02-28');

-- 5. MANAGES Tablosu (15 Kayıt)
INSERT INTO MANAGES (UserID, FridgeID) VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4),
(5, 5),
(6, 6),
(7, 7),
(8, 8),
(9, 9),
(10, 10),
(11, 11),
(12, 12),
(13, 13),
(14, 14),
(15, 15);

-- 6. STORAGE_AREA Tablosu (15 Kayıt)
INSERT INTO STORAGE_AREA (FridgeID, AreaName, Type, MaxCapacity, TargetTemperature, CurrentTemperature) VALUES
(1, 'Main Shelf 1', 'Shelf', 20.0, 4.0, 4.2),
(1, 'Crisper Drawer', 'Drawer', 15.0, 6.0, 6.1),
(1, 'Freezer Box', 'Freezer', 30.0, -18.0, -17.5),
(2, 'Door Rack', 'Door', 5.0, 8.0, 8.5),
(2, 'Main Shelf 2', 'Shelf', 25.0, 4.0, 3.9),
(3, 'Meat Compartment', 'Drawer', 10.0, 0.0, 0.5),
(4, 'Freezer Top', 'Freezer', 20.0, -20.0, -19.8),
(5, 'Wine Rack', 'Shelf', 10.0, 10.0, 10.2),
(6, 'Dairy Box', 'Drawer', 8.0, 5.0, 5.0),
(7, 'Vegetable Bin', 'Drawer', 18.0, 7.0, 7.3),
(8, 'Middle Shelf', 'Shelf', 15.0, 3.0, 3.2),
(9, 'Deep Freeze', 'Freezer', 40.0, -22.0, -21.5),
(10, 'Bottle Holder', 'Door', 6.0, 7.0, 7.1),
(11, 'Snack Drawer', 'Drawer', 5.0, 5.0, 4.8),
(12, 'Deli Drawer', 'Drawer', 12.0, 2.0, 2.3);

-- 7. CATEGORY Tablosu (15 Kayıt)
INSERT INTO CATEGORY (CategoryID, CategoryName, Description, TargetStorageTemp, IconImage, ParentCategoryID) VALUES
(1, 'Food', 'All food items', NULL, 'food.png', NULL),
(2, 'Dairy', 'Milk and cheese', 4.0, 'dairy.png', 1),
(3, 'Vegetables', 'Fresh veggies', 6.0, 'veg.png', 1),
(4, 'Meat', 'Poultry and beef', 0.0, 'meat.png', 1),
(5, 'Beverages', 'Drinks and juices', 8.0, 'drink.png', 1),
(6, 'Fruits', 'Fresh fruits', 6.0, 'fruit.png', 1),
(7, 'Frozen', 'Frozen goods', -18.0, 'frozen.png', 1),
(8, 'Snacks', 'Chips and nuts', 20.0, 'snack.png', 1),
(9, 'Condiments', 'Sauces', 10.0, 'sauce.png', 1),
(10, 'Seafood', 'Fish', -2.0, 'fish.png', 4),
(11, 'Bakery', 'Breads and pastries', 20.0, 'bakery.png', 1),
(12, 'Leftovers', 'Cooked meals', 4.0, 'leftover.png', 1),
(13, 'Desserts', 'Sweets and cakes', 4.0, 'dessert.png', 1),
(14, 'Canned Goods', 'Cans and jars', 20.0, 'can.png', 1),
(15, 'Herbs', 'Fresh herbs', 6.0, 'herb.png', 3);

-- 8. FOOD_ITEM Tablosu (30 Kayıt: Alt tablolar 15'er alsın diye)
-- DİKKAT: FridgeID ve AreaName ikilisi mutlaka STORAGE_AREA tablosunda var olan veriler olmalıdır.
INSERT INTO FOOD_ITEM (ItemID, Name, Amount, AddedDate, ExpirationDate, UserID, CategoryID, FridgeID, AreaName) VALUES
-- İlk 15: Paketli Gıdalar için
(1, 'Milk 1L', 2.0, '2026-02-25', '2026-03-05', 1, 2, 1, 'Main Shelf 1'),
(2, 'Cheddar Cheese', 1.5, '2026-02-20', '2026-04-10', 2, 2, 1, 'Main Shelf 1'),
(3, 'Orange Juice', 1.0, '2026-02-21', '2026-03-15', 4, 5, 2, 'Door Rack'),
(4, 'Frozen Pizza', 4.0, '2026-01-15', '2026-08-20', 6, 7, 1, 'Freezer Box'),
(5, 'Ketchup', 1.0, '2026-02-01', '2027-01-01', 7, 9, 2, 'Door Rack'),
(6, 'Yogurt', 4.0, '2026-02-22', '2026-03-08', 9, 2, 6, 'Dairy Box'),
(7, 'Pasta Sauce', 2.0, '2026-01-10', '2026-12-30', 11, 9, 2, 'Door Rack'),
(8, 'Ice Cream', 1.0, '2026-02-14', '2026-09-01', 12, 13, 9, 'Deep Freeze'),
(9, 'Butter', 1.0, '2026-02-15', '2026-05-20', 15, 2, 6, 'Dairy Box'),
(10, 'Cola', 6.0, '2026-02-10', '2027-02-10', 1, 5, 10, 'Bottle Holder'),
(11, 'Chicken Nuggets', 1.5, '2026-01-20', '2026-11-15', 3, 7, 9, 'Deep Freeze'),
(12, 'Mayonnaise', 1.0, '2026-02-05', '2026-10-05', 4, 9, 2, 'Door Rack'),
(13, 'Mineral Water', 6.0, '2026-01-25', '2027-01-25', 8, 5, 10, 'Bottle Holder'),
(14, 'Chocolate', 3.0, '2026-02-14', '2027-02-14', 11, 8, 11, 'Snack Drawer'),
(15, 'Mustard', 1.0, '2026-01-30', '2026-12-30', 12, 9, 2, 'Door Rack'),

-- Son 15: Taze Gıdalar için
(16, 'Tomatoes', 5.0, '2026-02-26', '2026-03-04', 3, 3, 1, 'Crisper Drawer'),
(17, 'Chicken Breast', 3.0, '2026-02-27', '2026-03-02', 1, 4, 3, 'Meat Compartment'),
(18, 'Apples', 6.0, '2026-02-24', '2026-03-10', 5, 6, 7, 'Vegetable Bin'),
(19, 'Salmon', 2.0, '2026-02-27', '2026-03-01', 8, 10, 4, 'Freezer Top'),
(20, 'Steak', 2.0, '2026-03-02', '2026-03-07', 13, 4, 3, 'Meat Compartment'),
(21, 'Carrots', 8.0, '2026-02-28', '2026-03-15', 14, 3, 1, 'Crisper Drawer'),
(22, 'Grapes', 2.5, '2026-03-01', '2026-03-08', 2, 6, 7, 'Vegetable Bin'),
(23, 'Eggs', 12.0, '2026-02-26', '2026-03-26', 5, 2, 8, 'Middle Shelf'),
(24, 'Potatoes', 10.0, '2026-02-20', '2026-04-20', 6, 3, 1, 'Crisper Drawer'),
(25, 'Sausage', 2.0, '2026-02-28', '2026-03-14', 7, 4, 12, 'Deli Drawer'),
(26, 'Bananas', 5.0, '2026-03-02', '2026-03-07', 9, 6, 7, 'Vegetable Bin'),
(27, 'Peas', 1.0, '2026-01-12', '2026-12-12', 10, 7, 1, 'Freezer Box'),
(28, 'Tuna', 4.0, '2026-02-01', '2028-02-01', 13, 14, 8, 'Middle Shelf'),
(29, 'Parsley', 1.0, '2026-03-03', '2026-03-10', 14, 15, 1, 'Crisper Drawer'),
(30, 'Bread', 1.0, '2026-03-01', '2026-03-06', 10, 11, 8, 'Middle Shelf');

-- 9. PACKAGED_FOOD Tablosu (15 Kayıt)
INSERT INTO PACKAGED_FOOD (ItemID, Barcode, BrandName, IngredientsList, NutritionalInfo, PackagingType) VALUES
(1, '8691234567801', 'Pinar', 'Cow Milk', 'Fat: 3g, Protein: 3g', 'Carton'),
(2, '8691234567802', 'Sütaş', 'Milk, Rennet, Salt', 'Fat: 30g, Protein: 25g', 'Plastic Wrap'),
(3, '8691234567803', 'Tropicana', 'Oranges, Sugar', 'Carbs: 11g, Vit C: 50mg', 'Bottle'),
(4, '8691234567804', 'Dr. Oetker', 'Flour, Cheese, Tomato, Pepperoni', 'Calories: 250kcal', 'Box'),
(5, '8691234567805', 'Heinz', 'Tomatoes, Vinegar, Sugar, Spices', 'Sugar: 22g', 'Plastic Bottle'),
(6, '8691234567806', 'Danone', 'Milk, Yogurt Cultures', 'Fat: 1.5g', 'Plastic Tub'),
(7, '8691234567807', 'Barilla', 'Tomatoes, Basil, Olive Oil', 'Fat: 2g', 'Glass Jar'),
(8, '8691234567808', 'Algida', 'Milk, Cream, Sugar, Vanilla', 'Calories: 200kcal', 'Tub'),
(9, '8691234567809', 'President', 'Cream, Salt', 'Fat: 82%', 'Foil Wrap'),
(10, '8691234567810', 'Coca-Cola', 'Carbonated Water, Sugar, Caffeine', 'Sugar: 10g', 'Can'),
(11, '8691234567811', 'Banvit', 'Chicken, Breading, Spices', 'Protein: 15g', 'Bag'),
(12, '8691234567812', 'Calve', 'Oil, Egg, Vinegar, Lemon', 'Fat: 70g', 'Glass Jar'),
(13, '8691234567813', 'Beypazarı', 'Natural Mineral Water', 'Magnesium: 15mg', 'Glass Bottle'),
(14, '8691234567814', 'Milka', 'Sugar, Cocoa Butter, Milk', 'Calories: 530kcal', 'Wrapper'),
(15, '8691234567815', 'Kühne', 'Water, Mustard Seed, Vinegar', 'Sodium: 400mg', 'Glass Jar');

-- 10. FRESH_FOOD Tablosu (15 Kayıt)
INSERT INTO FRESH_FOOD (ItemID, SpoilageRisk, IsOrganic, OriginFarm, StorageInstruction, FreshnessStatus) VALUES
(16, 'High', 1, 'Green Valley Farm', 'Keep dry', 'Fresh'),
(17, 'High', 0, 'Local Poultry', 'Cook thoroughly', 'Fresh'),
(18, 'Medium', 1, 'Orchard Hills', 'Keep in drawer', 'Fresh'),
(19, 'High', 0, 'North Sea Catch', 'Freeze if not used in 2 days', 'Fresh'),
(20, 'High', 1, 'Prime Beef Co.', 'Keep refrigerated below 4C', 'Fresh'),
(21, 'Low', 1, 'Green Valley Farm', 'Keep in crisper', 'Very Fresh'),
(22, 'Medium', 0, 'Vineyard Farms', 'Wash before eating', 'Fresh'),
(23, 'Medium', 1, 'Happy Hens Farm', 'Keep refrigerated', 'Good'),
(24, 'Low', 1, 'Root Cellar Co.', 'Keep in cool, dark place', 'Good'),
(25, 'High', 0, 'Namet Farms', 'Cook before eating', 'Fresh'),
(26, 'High', 0, 'Tropical Fruits Inc.', 'Do not refrigerate until ripe', 'Ripening'),
(27, 'Low', 1, 'Local Green Co.', 'Keep frozen', 'Frozen'),
(28, 'Medium', 0, 'Dardanel Fisheries', 'Consume quickly after opening', 'Good'),
(29, 'High', 1, 'City Greenhouse', 'Wrap in damp paper towel', 'Wilting'),
(30, 'High', 0, 'Town Bakery', 'Keep in bread box', 'Stale');

-- 11. SENSOR Tablosu (15 Kayıt)
INSERT INTO SENSOR (SensorID, SensorType, Manufacturer, InstallationDate, BatteryStatus, FridgeID) VALUES
(1, 'Temperature', 'BoschSensors', '2025-01-10 10:00:00', 95, 1),
(2, 'Humidity', 'BoschSensors', '2025-01-10 10:00:00', 95, 1),
(3, 'Door', 'LGSense', '2025-02-15 14:00:00', 88, 2),
(4, 'Temperature', 'BoschSensors', '2024-11-20 09:30:00', 72, 3),
(5, 'Weight', 'BekoTech', '2025-03-01 11:15:00', 100, 4),
(6, 'Temperature', 'SiemensElec', '2023-12-05 16:20:00', 45, 5),
(7, 'Door', 'VestelSmart', '2024-08-14 13:10:00', 60, 6),
(8, 'Humidity', 'ArcelikIoT', '2025-04-10 08:45:00', 98, 7),
(9, 'Temperature', 'WhirlpoolSense', '2024-05-22 15:50:00', 50, 8),
(10, 'Door', 'ProfiloTech', '2023-10-30 10:25:00', 30, 9),
(11, 'Temperature', 'GorenjeSens', '2025-01-25 12:00:00', 92, 10),
(12, 'Weight', 'SmegTech', '2024-07-11 11:30:00', 80, 11),
(13, 'Humidity', 'MieleSensors', '2025-05-05 09:10:00', 100, 12),
(14, 'Door', 'HaierSmart', '2023-11-18 14:40:00', 40, 13),
(15, 'Temperature', 'FrankeSensors', '2024-09-09 16:00:00', 75, 14);

-- 12. SENSOR_LOG Tablosu (15 Kayıt)
INSERT INTO SENSOR_LOG (SensorID, LogTimestamp, MeasuredValue, MeasurementUnit, AlertTriggered, SystemNotes) VALUES
(1, '2026-05-03 10:00:00', 4.2, 'Celsius', 0, 'Normal'),
(2, '2026-05-03 10:05:00', 55.0, 'Percent', 0, 'Normal'),
(3, '2026-05-03 10:10:00', 1.0, 'Boolean', 1, 'Door left open'),
(4, '2026-05-03 10:15:00', 3.9, 'Celsius', 0, 'Normal'),
(5, '2026-05-03 10:20:00', 2500.0, 'Grams', 0, 'Normal'),
(6, '2026-05-03 10:25:00', 5.5, 'Celsius', 1, 'Temp rising'),
(7, '2026-05-03 10:30:00', 0.0, 'Boolean', 0, 'Door closed'),
(8, '2026-05-03 10:35:00', 60.0, 'Percent', 0, 'Normal'),
(9, '2026-05-03 10:40:00', 3.2, 'Celsius', 0, 'Normal'),
(10, '2026-05-03 10:45:00', 0.0, 'Boolean', 0, 'Door closed'),
(11, '2026-05-03 10:50:00', 7.1, 'Celsius', 0, 'Normal'),
(12, '2026-05-03 10:55:00', 1200.0, 'Grams', 0, 'Normal'),
(13, '2026-05-03 11:00:00', 58.0, 'Percent', 0, 'Normal'),
(14, '2026-05-03 11:05:00', 1.0, 'Boolean', 1, 'Door open alert'),
(15, '2026-05-03 11:10:00', 4.0, 'Celsius', 0, 'Normal');

-- 13. CONSUMPTION_LOG Tablosu (15 Kayıt)
INSERT INTO CONSUMPTION_LOG (LogID, ActionType, ActionDate, Quantity, ReasonForWaste, ItemID) VALUES
(1, 'Consumed', '2026-05-01 08:00:00', 0.5, NULL, 1),
(2, 'Wasted', '2026-05-01 12:30:00', 1.0, 'Expired', 16),
(3, 'Consumed', '2026-05-02 09:15:00', 0.2, NULL, 3),
(4, 'Consumed', '2026-05-02 19:00:00', 1.0, NULL, 4),
(5, 'Wasted', '2026-05-03 07:45:00', 0.5, 'Moldy', 18),
(6, 'Consumed', '2026-05-03 13:20:00', 0.1, NULL, 5),
(7, 'Consumed', '2026-05-01 14:10:00', 2.0, NULL, 23),
(8, 'Consumed', '2026-05-02 18:30:00', 1.0, NULL, 17),
(9, 'Wasted', '2026-05-03 10:00:00', 0.5, 'Stale', 30),
(10, 'Consumed', '2026-05-01 20:15:00', 2.0, NULL, 10),
(11, 'Consumed', '2026-05-02 08:30:00', 1.5, NULL, 6),
(12, 'Wasted', '2026-05-03 09:00:00', 0.2, 'Dropped', 24),
(13, 'Consumed', '2026-05-01 16:45:00', 1.0, NULL, 14),
(14, 'Consumed', '2026-05-02 21:00:00', 0.5, NULL, 8),
(15, 'Consumed', '2026-05-03 12:00:00', 1.0, NULL, 28);

-- 14. RECIPE Tablosu (15 Kayıt)
INSERT INTO RECIPE (RecipeID, Title, PreparationTime, DifficultyLevel, CookingInstructions) VALUES
(1, 'Tomato Soup', 30, 'Easy', 'Chop tomatoes, boil with spices, blend.'),
(2, 'Chicken Salad', 20, 'Easy', 'Grill chicken, chop and mix with greens.'),
(3, 'Baked Salmon', 40, 'Medium', 'Season salmon, bake at 200C for 25 mins.'),
(4, 'Apple Pie', 60, 'Hard', 'Make dough, slice apples, bake for 45 mins.'),
(5, 'Cheese Omelette', 15, 'Easy', 'Beat eggs, fry, add cheese, fold.'),
(6, 'Pasta Bolognese', 45, 'Medium', 'Boil pasta, cook meat with tomato sauce.'),
(7, 'Grilled Steak', 25, 'Medium', 'Season steak, grill 5 mins each side.'),
(8, 'Fruit Smoothie', 10, 'Easy', 'Blend bananas, milk, and ice.'),
(9, 'Tuna Sandwich', 10, 'Easy', 'Mix tuna with mayo, spread on bread.'),
(10, 'Margarita Pizza', 90, 'Hard', 'Knead dough, add tomato and cheese, bake.'),
(11, 'Potato Salad', 25, 'Easy', 'Boil potatoes, mix with mayo and mustard.'),
(12, 'Roasted Carrots', 30, 'Easy', 'Slice carrots, oil, roast at 200C.'),
(13, 'Chicken Nuggets Meal', 20, 'Easy', 'Fry nuggets until golden brown.'),
(14, 'Chocolate Cake', 80, 'Hard', 'Mix flour, cocoa, eggs. Bake at 180C.'),
(15, 'Yogurt Parfait', 5, 'Easy', 'Layer yogurt with fruits and granola.');

-- 15. RECIPE_SUGGESTS Tablosu (15 Kayıt)
INSERT INTO RECIPE_SUGGESTS (RecipeID, ItemID) VALUES
(1, 16),  -- Tomato Soup -> Tomatoes
(2, 17),  -- Chicken Salad -> Chicken Breast
(3, 19),  -- Baked Salmon -> Salmon
(4, 18),  -- Apple Pie -> Apples
(5, 23),  -- Cheese Omelette -> Eggs
(6, 7),   -- Pasta Bolognese -> Pasta Sauce
(7, 20),  -- Grilled Steak -> Steak
(8, 26),  -- Fruit Smoothie -> Bananas
(9, 28),  -- Tuna Sandwich -> Tuna
(10, 2),  -- Margarita Pizza -> Cheddar Cheese
(11, 24), -- Potato Salad -> Potatoes
(12, 21), -- Roasted Carrots -> Carrots
(13, 11), -- Chicken Nuggets Meal -> Chicken Nuggets
(14, 14), -- Chocolate Cake -> Chocolate
(15, 6);  -- Yogurt Parfait -> Yogurt

-- 16. WASTE_REPORT Tablosu (15 Kayıt)
INSERT INTO WASTE_REPORT (ReportID, GenerationDate, TotalMoneySpent, TotalWasteAmount, ReportPeriod, UserID) VALUES
(1, '2026-01-31 23:59:00', 500.00, 2.50, 'January 2026', 1),
(2, '2026-02-28 23:59:00', 650.50, 4.00, 'February 2026', 2),
(3, '2026-03-31 23:59:00', 480.00, 1.20, 'March 2026', 3),
(4, '2026-04-30 23:59:00', 700.00, 5.50, 'April 2026', 4),
(5, '2026-05-01 10:00:00', 520.00, 3.00, 'April 2026', 5),
(6, '2026-01-31 23:59:00', 300.00, 1.00, 'January 2026', 6),
(7, '2026-02-28 23:59:00', 450.00, 2.20, 'February 2026', 7),
(8, '2026-03-31 23:59:00', 610.75, 3.80, 'March 2026', 8),
(9, '2026-04-30 23:59:00', 590.20, 4.10, 'April 2026', 9),
(10, '2026-05-02 09:00:00', 800.00, 6.00, 'April 2026', 10),
(11, '2026-01-31 23:59:00', 420.00, 1.50, 'January 2026', 11),
(12, '2026-02-28 23:59:00', 510.00, 2.80, 'February 2026', 12),
(13, '2026-03-31 23:59:00', 490.50, 3.10, 'March 2026', 13),
(14, '2026-04-30 23:59:00', 630.00, 4.50, 'April 2026', 14),
(15, '2026-05-03 08:00:00', 540.00, 2.00, 'April 2026', 15);

# Smart Fridge · SQL Server

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A SQL Server inventory model linking food storage, sensor logs, consumption, recipes and waste reporting across 16 tables.

## Follow a food item

Start with [the schema](02-schema.sql) and [synthetic fixtures](03-seed.sql). A fridge contains storage areas. Food items link to categories, with additional attributes for packaged and fresh food. Consumption logs capture stock changes and sensor readings provide environmental history.

- [Procedures](08-procedures.sql) check expiry dates and log consumption.
- [Functions](09-user-functions.sql) calculate days to expiry and filter items by category.
- [Indexes](12-indexes.sql) support date and name lookups.
- [View example](13-views.sql) inserts through a joined view and removes the test item through the underlying table.

The public version defines the waste report primary key as nonclustered at table creation, so the date index can be added without dropping a populated table. Expiry results vary with the server date.

## Run in SQL Server Management Studio

Use a fresh, disposable **SmartFridgeDB** database. Run [01-database.sql](01-database.sql) once to create it, then select **SmartFridgeDB** and run the remaining numbered scripts in order. Use a client that recognizes GO batch separators.

The examples modify demonstration records. Recreate the sandbox for a clean run. Core schema and query batches were checked in an isolated SQL Server transaction.

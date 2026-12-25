# Weather Station Network · SQL Server

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A 13-table SQL Server project covering weather stations, sensor readings, forecasts, alerts and staffing.

## From a station to a reading

The [schema](02-schema.sql) links each weather station to a location and each reading to a sensor. Separate tables represent staff assignments, forecasts and weather alerts. The [sample data](03-seed.sql) uses fictional employee records.

Try [joins](05-joins.sql) to inspect equipment by region. The [procedures](08-procedures.sql) return alert counts and average readings. A [composite index](12-indexes.sql) supports sensor and descending timestamp queries.

The [active-stations view](13-views.sql) demonstrates WITH CHECK OPTION. A test attempts to insert a station under maintenance, catches the expected rejection and continues with the remaining query.

## Run in SQL Server Management Studio

Use a fresh, disposable **WeatherForecastDB** database. Run [01-database.sql](01-database.sql) once to create it, then select **WeatherForecastDB** and run the remaining numbered scripts in order. Use a client that recognizes GO batch separators.

The examples modify demonstration records. Recreate the sandbox for a clean run. Core schema and query batches were checked in an isolated SQL Server transaction.

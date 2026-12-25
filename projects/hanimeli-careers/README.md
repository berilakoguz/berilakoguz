# Hanımeli · Recruitment portal

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A Turkish hiring form with server-side validation, shift preferences and a separate administrator view backed by Cloudflare D1.

## Request flow

The [application endpoint](app/api/applications/route.ts) validates incoming fields before writing to the [D1 schema](db/schema.ts). The [admin API](app/api/admin) checks the session before returning applications. Admin login is disabled until both local secrets have been configured.

## Local development

Use Node.js 22.13 or later. Run **npm ci** and **npm run dev** to start the interface. The Vite configuration defines a development D1 binding named DB.

The [schema helper](db/ensure-schema.ts) initializes local storage on first use. The two [SQL migrations](drizzle) document the schema and shift fields. For the admin flow, supply ADMIN_PASSWORD and ADMIN_SESSION_SECRET through your local worker environment. Use a separate, randomly generated value for each.

The repository includes no employee records, application exports, production binding IDs or live credentials. Use sample entries only.

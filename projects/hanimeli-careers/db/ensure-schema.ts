import { env } from "cloudflare:workers";

export function getD1Binding() {
  const binding = (env as unknown as { DB?: D1Database }).DB;
  if (!binding) {
    throw new Error("Başvuru veritabanına şu anda ulaşılamıyor.");
  }
  return binding;
}

export async function ensureApplicationsSchema() {
  const d1 = getD1Binding();
  await d1.batch([
    d1.prepare(`
      CREATE TABLE IF NOT EXISTS applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT NOT NULL UNIQUE,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        age INTEGER NOT NULL,
        district TEXT NOT NULL,
        student_status TEXT NOT NULL,
        school_details TEXT,
        education_level TEXT NOT NULL,
        experience_level TEXT NOT NULL,
        experience_details TEXT,
        work_areas TEXT NOT NULL,
        available_shifts TEXT NOT NULL DEFAULT '[]',
        work_duration TEXT NOT NULL,
        start_availability TEXT NOT NULL,
        about TEXT NOT NULL,
        "references" TEXT,
        consent_at TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        admin_note TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `),
    d1.prepare(`
      CREATE INDEX IF NOT EXISTS applications_created_at_idx
      ON applications (created_at)
    `),
  ]);

  const columnInfo = await d1
    .prepare("PRAGMA table_info(applications)")
    .all<{ name: string }>();
  const hasAvailableShifts = columnInfo.results.some(
    (column) => column.name === "available_shifts",
  );

  if (!hasAvailableShifts) {
    try {
      await d1
        .prepare(
          "ALTER TABLE applications ADD COLUMN available_shifts TEXT NOT NULL DEFAULT '[]'",
        )
        .run();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!message.toLowerCase().includes("duplicate column")) throw error;
    }
  }
}

import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const applications = sqliteTable("applications", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  age: integer("age").notNull(),
  district: text("district").notNull(),
  studentStatus: text("student_status").notNull(),
  schoolDetails: text("school_details"),
  educationLevel: text("education_level").notNull(),
  experienceLevel: text("experience_level").notNull(),
  experienceDetails: text("experience_details"),
  workAreas: text("work_areas").notNull(),
  availableShifts: text("available_shifts").notNull().default("[]"),
  workDuration: text("work_duration").notNull(),
  startAvailability: text("start_availability").notNull(),
  about: text("about").notNull(),
  references: text("references"),
  consentAt: text("consent_at").notNull(),
  status: text("status").notNull().default("new"),
  adminNote: text("admin_note").notNull().default(""),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

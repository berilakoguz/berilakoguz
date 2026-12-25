CREATE TABLE `applications` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`code` text NOT NULL,
	`full_name` text NOT NULL,
	`phone` text NOT NULL,
	`age` integer NOT NULL,
	`district` text NOT NULL,
	`student_status` text NOT NULL,
	`school_details` text,
	`education_level` text NOT NULL,
	`experience_level` text NOT NULL,
	`experience_details` text,
	`work_areas` text NOT NULL,
	`work_duration` text NOT NULL,
	`start_availability` text NOT NULL,
	`about` text NOT NULL,
	`references` text,
	`consent_at` text NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`admin_note` text DEFAULT '' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `applications_code_unique` ON `applications` (`code`);

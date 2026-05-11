CREATE TABLE `audit_events` (
	`id` text PRIMARY KEY NOT NULL,
	`society_id` text NOT NULL,
	`actor_member_id` text,
	`action` text NOT NULL,
	`entity_type` text NOT NULL,
	`entity_id` text,
	`details` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`society_id`) REFERENCES `societies`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`actor_member_id`) REFERENCES `members`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `audit_events_society_id_idx` ON `audit_events` (`society_id`);--> statement-breakpoint
CREATE INDEX `audit_events_created_at_idx` ON `audit_events` (`created_at`);--> statement-breakpoint
CREATE TABLE `society_settings` (
	`society_id` text PRIMARY KEY NOT NULL,
	`fiscal_year_start_month` integer DEFAULT 4 NOT NULL,
	`maintenance_due_day` integer DEFAULT 10 NOT NULL,
	`default_currency` text DEFAULT 'INR' NOT NULL,
	`notes` text,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`society_id`) REFERENCES `societies`(`id`) ON UPDATE no action ON DELETE cascade
);

CREATE TABLE `dashboard_records` (
	`id` text PRIMARY KEY NOT NULL,
	`module_slug` text NOT NULL,
	`title` text NOT NULL,
	`meta` text NOT NULL,
	`status` text NOT NULL,
	`society_id` text NOT NULL,
	`created_by_member_id` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`society_id`) REFERENCES `societies`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`created_by_member_id`) REFERENCES `members`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `dashboard_records_society_id_idx` ON `dashboard_records` (`society_id`);--> statement-breakpoint
CREATE TABLE `invoices` (
	`id` text PRIMARY KEY NOT NULL,
	`society_id` text NOT NULL,
	`member_id` text NOT NULL,
	`category` text NOT NULL,
	`title` text NOT NULL,
	`amount_paise` integer NOT NULL,
	`period_label` text,
	`due_date` text,
	`status` text DEFAULT 'draft' NOT NULL,
	`notes` text,
	`created_by_member_id` text,
	`email_notification_sent_at` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`society_id`) REFERENCES `societies`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`member_id`) REFERENCES `members`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`created_by_member_id`) REFERENCES `members`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `invoices_society_id_idx` ON `invoices` (`society_id`);--> statement-breakpoint
CREATE INDEX `invoices_member_id_idx` ON `invoices` (`member_id`);--> statement-breakpoint
CREATE TABLE `leads` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`city` text NOT NULL,
	`urgency` text NOT NULL,
	`issue` text NOT NULL,
	`locale` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `members` (
	`id` text PRIMARY KEY NOT NULL,
	`society_id` text NOT NULL,
	`email` text NOT NULL,
	`full_name` text NOT NULL,
	`phone` text,
	`flat_label` text,
	`role` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`society_id`) REFERENCES `societies`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `members_email_unique` ON `members` (`email`);--> statement-breakpoint
CREATE INDEX `members_society_id_idx` ON `members` (`society_id`);--> statement-breakpoint
CREATE TABLE `societies` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`city` text,
	`registration_number` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `societies_slug_unique` ON `societies` (`slug`);
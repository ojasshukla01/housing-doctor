ALTER TABLE `society_settings` ADD COLUMN `dues_reminder_days_before` integer DEFAULT 7 NOT NULL;--> statement-breakpoint
ALTER TABLE `society_settings` ADD COLUMN `email_members_on_new_notice` integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE `society_settings` ADD COLUMN `email_members_on_invoice` integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE `society_settings` ADD COLUMN `email_committee_on_complaint` integer DEFAULT 1 NOT NULL;--> statement-breakpoint
CREATE TABLE `member_notification_prefs` (
	`member_id` text PRIMARY KEY NOT NULL,
	`email_maintenance_reminders` integer DEFAULT 1 NOT NULL,
	`email_society_notices` integer DEFAULT 1 NOT NULL,
	`email_invoices_and_receipts` integer DEFAULT 1 NOT NULL,
	`email_complaint_updates` integer DEFAULT 1 NOT NULL,
	`email_vault_documents` integer DEFAULT 0 NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`member_id`) REFERENCES `members`(`id`) ON UPDATE no action ON DELETE cascade
);

CREATE TABLE `invoice_payments` (
	`id` text PRIMARY KEY NOT NULL,
	`society_id` text NOT NULL,
	`invoice_id` text NOT NULL,
	`amount_paise` integer NOT NULL,
	`method` text NOT NULL,
	`reference` text,
	`paid_at` integer NOT NULL,
	`recorded_by_member_id` text,
	`notes` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`society_id`) REFERENCES `societies`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`invoice_id`) REFERENCES `invoices`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`recorded_by_member_id`) REFERENCES `members`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `invoice_payments_society_id_idx` ON `invoice_payments` (`society_id`);--> statement-breakpoint
CREATE INDEX `invoice_payments_invoice_id_idx` ON `invoice_payments` (`invoice_id`);--> statement-breakpoint
CREATE TABLE `society_documents` (
	`id` text PRIMARY KEY NOT NULL,
	`society_id` text NOT NULL,
	`title` text NOT NULL,
	`category` text NOT NULL,
	`file_name` text NOT NULL,
	`mime_type` text NOT NULL,
	`size_bytes` integer NOT NULL,
	`storage_path` text NOT NULL,
	`scan_status` text DEFAULT 'skipped' NOT NULL,
	`uploaded_by_member_id` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`society_id`) REFERENCES `societies`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`uploaded_by_member_id`) REFERENCES `members`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `society_documents_society_id_idx` ON `society_documents` (`society_id`);
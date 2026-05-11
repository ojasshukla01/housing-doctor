CREATE TABLE "societies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"slug" varchar(120) NOT NULL,
	"city" text,
	"registration_number" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "societies_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "members" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"society_id" uuid NOT NULL,
	"email" text NOT NULL,
	"full_name" text NOT NULL,
	"phone" text,
	"flat_label" text,
	"role" varchar(40) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "members_society_id_societies_id_fk" FOREIGN KEY ("society_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action,
	CONSTRAINT "members_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "invoices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"society_id" uuid NOT NULL,
	"member_id" uuid NOT NULL,
	"category" varchar(50) NOT NULL,
	"title" text NOT NULL,
	"amount_paise" integer NOT NULL,
	"period_label" text,
	"due_date" date,
	"status" varchar(30) DEFAULT 'draft' NOT NULL,
	"notes" text,
	"created_by_member_id" uuid,
	"email_notification_sent_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "invoices_society_id_societies_id_fk" FOREIGN KEY ("society_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action,
	CONSTRAINT "invoices_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE cascade ON UPDATE no action,
	CONSTRAINT "invoices_created_by_member_id_members_id_fk" FOREIGN KEY ("created_by_member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action
);
--> statement-breakpoint
ALTER TABLE "dashboard_records" ADD COLUMN "society_id" uuid;
--> statement-breakpoint
ALTER TABLE "dashboard_records" ADD COLUMN "created_by_member_id" uuid;
--> statement-breakpoint
ALTER TABLE "dashboard_records" ADD CONSTRAINT "dashboard_records_society_id_societies_id_fk" FOREIGN KEY ("society_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "dashboard_records" ADD CONSTRAINT "dashboard_records_created_by_member_id_members_id_fk" FOREIGN KEY ("created_by_member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
--> statement-breakpoint
CREATE INDEX "invoices_society_id_idx" ON "invoices" USING btree ("society_id");
--> statement-breakpoint
CREATE INDEX "invoices_member_id_idx" ON "invoices" USING btree ("member_id");
--> statement-breakpoint
CREATE INDEX "members_society_id_idx" ON "members" USING btree ("society_id");
--> statement-breakpoint
CREATE INDEX "dashboard_records_society_id_idx" ON "dashboard_records" USING btree ("society_id");
--> statement-breakpoint
INSERT INTO "societies" ("id", "name", "slug", "city", "registration_number")
VALUES (
	'11111111-1111-1111-1111-111111111111',
	'Shree Ganesh Cooperative Housing Society',
	'shree-ganesh-chs',
	'Mumbai',
	'Example registration / PAN'
);
--> statement-breakpoint
INSERT INTO "members" ("id", "society_id", "email", "full_name", "phone", "flat_label", "role")
VALUES
	(
		'22222222-2222-2222-2222-222222222222',
		'11111111-1111-1111-1111-111111111111',
		'secretary@example.com',
		'Rajesh Kulkarni (Secretary)',
		'+91 90000 00001',
		'Office',
		'secretary'
	),
	(
		'33333333-3333-3333-3333-333333333333',
		'11111111-1111-1111-1111-111111111111',
		'member@example.com',
		'Anita Deshmukh',
		'+91 90000 00002',
		'A-402',
		'member'
	),
	(
		'44444444-4444-4444-4444-444444444444',
		'11111111-1111-1111-1111-111111111111',
		'committee@example.com',
		'Suresh Patil (Committee)',
		'+91 90000 00003',
		'B-105',
		'committee'
	),
	(
		'55555555-5555-5555-5555-555555555555',
		'11111111-1111-1111-1111-111111111111',
		'platform@example.com',
		'Website Administrator (Demo)',
		'+91 90000 00999',
		'Platform',
		'platform_admin'
	);
--> statement-breakpoint
UPDATE "dashboard_records" SET "society_id" = '11111111-1111-1111-1111-111111111111' WHERE "society_id" IS NULL;
--> statement-breakpoint
ALTER TABLE "dashboard_records" ALTER COLUMN "society_id" SET DEFAULT '11111111-1111-1111-1111-111111111111';
--> statement-breakpoint
ALTER TABLE "dashboard_records" ALTER COLUMN "society_id" SET NOT NULL;
--> statement-breakpoint
INSERT INTO "dashboard_records" ("module_slug", "title", "meta", "status", "society_id", "created_by_member_id")
VALUES (
	'notices',
	'Water tank cleaning — Sunday 6 AM to 2 PM',
	'Posted for all wings · MC approved',
	'Published',
	'11111111-1111-1111-1111-111111111111',
	'22222222-2222-2222-2222-222222222222'
);
--> statement-breakpoint
INSERT INTO "invoices" (
	"id",
	"society_id",
	"member_id",
	"category",
	"title",
	"amount_paise",
	"period_label",
	"due_date",
	"status",
	"notes",
	"created_by_member_id",
	"email_notification_sent_at"
)
VALUES (
	'66666666-6666-6666-6666-666666666666',
	'11111111-1111-1111-1111-111111111111',
	'33333333-3333-3333-3333-333333333333',
	'maintenance',
	'Monthly maintenance — April 2026',
	450000,
	'April 2026',
	'2026-05-15',
	'sent',
	'Includes sinking fund component as per AGM resolution.',
	'22222222-2222-2222-2222-222222222222',
	now()
);

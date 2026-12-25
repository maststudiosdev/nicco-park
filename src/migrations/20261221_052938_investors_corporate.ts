import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`filings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`section\` text NOT NULL,
  	\`group\` text,
  	\`source\` text DEFAULT 'upload',
  	\`file_id\` integer,
  	\`url\` text,
  	\`date\` text,
  	\`is_new\` integer,
  	\`order\` numeric DEFAULT 0,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`file_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`filings_section_idx\` ON \`filings\` (\`section\`);`)
  await db.run(sql`CREATE INDEX \`filings_group_idx\` ON \`filings\` (\`group\`);`)
  await db.run(sql`CREATE INDEX \`filings_file_idx\` ON \`filings\` (\`file_id\`);`)
  await db.run(sql`CREATE INDEX \`filings_date_idx\` ON \`filings\` (\`date\`);`)
  await db.run(sql`CREATE INDEX \`filings_updated_at_idx\` ON \`filings\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`filings_created_at_idx\` ON \`filings\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`albums_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`source\` text DEFAULT 'upload',
  	\`file_id\` integer,
  	\`url\` text,
  	FOREIGN KEY (\`file_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`albums\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`albums_images_order_idx\` ON \`albums_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`albums_images_parent_id_idx\` ON \`albums_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`albums_images_file_idx\` ON \`albums_images\` (\`file_id\`);`)
  await db.run(sql`CREATE TABLE \`albums_images_locales\` (
  	\`alt\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`albums_images\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`albums_images_locales_locale_parent_id_unique\` ON \`albums_images_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`albums\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`kind\` text DEFAULT 'gallery' NOT NULL,
  	\`date\` text,
  	\`order\` numeric DEFAULT 0,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`albums_updated_at_idx\` ON \`albums\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`albums_created_at_idx\` ON \`albums\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`albums_locales\` (
  	\`title\` text NOT NULL,
  	\`summary\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`albums\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`albums_locales_locale_parent_id_unique\` ON \`albums_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_profile\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_profile_order_idx\` ON \`corporate_profile\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_profile_parent_id_idx\` ON \`corporate_profile\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_profile_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_profile\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_profile_locales_locale_parent_id_unique\` ON \`corporate_profile_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_grievance\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`email\` text,
  	\`phone\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_grievance_order_idx\` ON \`corporate_grievance\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_grievance_parent_id_idx\` ON \`corporate_grievance\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_grievance_locales\` (
  	\`role\` text,
  	\`address\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_grievance\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_grievance_locales_locale_parent_id_unique\` ON \`corporate_grievance_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_management\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`email\` text,
  	\`phone\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_management_order_idx\` ON \`corporate_management\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_management_parent_id_idx\` ON \`corporate_management\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_management_locales\` (
  	\`role\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_management\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_management_locales_locale_parent_id_unique\` ON \`corporate_management_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_nodal_officers\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`email\` text,
  	\`phone\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_nodal_officers_order_idx\` ON \`corporate_nodal_officers\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_nodal_officers_parent_id_idx\` ON \`corporate_nodal_officers\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_nodal_officers_locales\` (
  	\`role\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_nodal_officers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_nodal_officers_locales_locale_parent_id_unique\` ON \`corporate_nodal_officers_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_projects_body\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_projects\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_projects_body_order_idx\` ON \`corporate_projects_body\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_projects_body_parent_id_idx\` ON \`corporate_projects_body\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_projects_body_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_projects_body\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_projects_body_locales_locale_parent_id_unique\` ON \`corporate_projects_body_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_projects_bullets_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_projects_bullets\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_projects_bullets_items_order_idx\` ON \`corporate_projects_bullets_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_projects_bullets_items_parent_id_idx\` ON \`corporate_projects_bullets_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_projects_bullets_items_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_projects_bullets_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_projects_bullets_items_locales_locale_parent_id_un\` ON \`corporate_projects_bullets_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_projects_bullets\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_projects\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_projects_bullets_order_idx\` ON \`corporate_projects_bullets\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_projects_bullets_parent_id_idx\` ON \`corporate_projects_bullets\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_projects_bullets_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_projects_bullets\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_projects_bullets_locales_locale_parent_id_unique\` ON \`corporate_projects_bullets_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_projects\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_projects_order_idx\` ON \`corporate_projects\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_projects_parent_id_idx\` ON \`corporate_projects\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_projects_locales\` (
  	\`heading\` text NOT NULL,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_projects\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_projects_locales_locale_parent_id_unique\` ON \`corporate_projects_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_awards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_awards\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_awards_items_order_idx\` ON \`corporate_awards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_awards_items_parent_id_idx\` ON \`corporate_awards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_awards_items_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_awards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_awards_items_locales_locale_parent_id_unique\` ON \`corporate_awards_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_awards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`year\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_awards_order_idx\` ON \`corporate_awards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_awards_parent_id_idx\` ON \`corporate_awards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_certifications\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_certifications_order_idx\` ON \`corporate_certifications\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_certifications_parent_id_idx\` ON \`corporate_certifications\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_certifications_locales\` (
  	\`note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_certifications\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_certifications_locales_locale_parent_id_unique\` ON \`corporate_certifications_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_certificate_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`url\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_certificate_images_order_idx\` ON \`corporate_certificate_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_certificate_images_parent_id_idx\` ON \`corporate_certificate_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`corporate_certificate_images_image_idx\` ON \`corporate_certificate_images\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_certificate_images_locales\` (
  	\`alt\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_certificate_images\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_certificate_images_locales_locale_parent_id_unique\` ON \`corporate_certificate_images_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_videos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`youtube_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`corporate_videos_order_idx\` ON \`corporate_videos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`corporate_videos_parent_id_idx\` ON \`corporate_videos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate_videos_locales\` (
  	\`title\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate_videos\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_videos_locales_locale_parent_id_unique\` ON \`corporate_videos_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`corporate\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`registered_office_name\` text,
  	\`registered_office_phone\` text,
  	\`registered_office_email\` text,
  	\`registered_office_cin\` text,
  	\`registered_office_gstin\` text,
  	\`registered_office_bse_code\` text,
  	\`registrar_name\` text,
  	\`registrar_phone\` text,
  	\`registrar_fax\` text,
  	\`registrar_email\` text,
  	\`registrar_website\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`corporate_locales\` (
  	\`vision\` text,
  	\`mission\` text,
  	\`policy\` text,
  	\`company_heading\` text,
  	\`company_body\` text,
  	\`registered_office_address\` text,
  	\`registrar_address\` text,
  	\`certifications_intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`corporate\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`corporate_locales_locale_parent_id_unique\` ON \`corporate_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`roles\` ADD \`permissions_investors\` text DEFAULT 'none';`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`filings_id\` integer REFERENCES filings(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`albums_id\` integer REFERENCES albums(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_filings_id_idx\` ON \`payload_locked_documents_rels\` (\`filings_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_albums_id_idx\` ON \`payload_locked_documents_rels\` (\`albums_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`filings\`;`)
  await db.run(sql`DROP TABLE \`albums_images\`;`)
  await db.run(sql`DROP TABLE \`albums_images_locales\`;`)
  await db.run(sql`DROP TABLE \`albums\`;`)
  await db.run(sql`DROP TABLE \`albums_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_profile\`;`)
  await db.run(sql`DROP TABLE \`corporate_profile_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_grievance\`;`)
  await db.run(sql`DROP TABLE \`corporate_grievance_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_management\`;`)
  await db.run(sql`DROP TABLE \`corporate_management_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_nodal_officers\`;`)
  await db.run(sql`DROP TABLE \`corporate_nodal_officers_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_projects_body\`;`)
  await db.run(sql`DROP TABLE \`corporate_projects_body_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_projects_bullets_items\`;`)
  await db.run(sql`DROP TABLE \`corporate_projects_bullets_items_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_projects_bullets\`;`)
  await db.run(sql`DROP TABLE \`corporate_projects_bullets_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_projects\`;`)
  await db.run(sql`DROP TABLE \`corporate_projects_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_awards_items\`;`)
  await db.run(sql`DROP TABLE \`corporate_awards_items_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_awards\`;`)
  await db.run(sql`DROP TABLE \`corporate_certifications\`;`)
  await db.run(sql`DROP TABLE \`corporate_certifications_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_certificate_images\`;`)
  await db.run(sql`DROP TABLE \`corporate_certificate_images_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate_videos\`;`)
  await db.run(sql`DROP TABLE \`corporate_videos_locales\`;`)
  await db.run(sql`DROP TABLE \`corporate\`;`)
  await db.run(sql`DROP TABLE \`corporate_locales\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`pages_id\` integer,
  	\`offers_id\` integer,
  	\`events_id\` integer,
  	\`posts_id\` integer,
  	\`tickets_id\` integer,
  	\`extras_id\` integer,
  	\`worlds_id\` integer,
  	\`rides_id\` integer,
  	\`faqs_id\` integer,
  	\`crews_id\` integer,
  	\`moments_id\` integer,
  	\`venues_id\` integer,
  	\`occasions_id\` integer,
  	\`audit_log_id\` integer,
  	\`sections_id\` integer,
  	\`redirects_id\` integer,
  	\`webhooks_id\` integer,
  	\`media_id\` integer,
  	\`translations_id\` integer,
  	\`users_id\` integer,
  	\`roles_id\` integer,
  	\`payload_folders_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`offers_id\`) REFERENCES \`offers\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`events_id\`) REFERENCES \`events\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`posts_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tickets_id\`) REFERENCES \`tickets\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`extras_id\`) REFERENCES \`extras\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`worlds_id\`) REFERENCES \`worlds\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`rides_id\`) REFERENCES \`rides\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`crews_id\`) REFERENCES \`crews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`moments_id\`) REFERENCES \`moments\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`venues_id\`) REFERENCES \`venues\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`occasions_id\`) REFERENCES \`occasions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`audit_log_id\`) REFERENCES \`audit_log\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`sections_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`redirects_id\`) REFERENCES \`redirects\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`webhooks_id\`) REFERENCES \`webhooks\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`translations_id\`) REFERENCES \`translations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`roles_id\`) REFERENCES \`roles\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`payload_folders_id\`) REFERENCES \`payload_folders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "pages_id", "offers_id", "events_id", "posts_id", "tickets_id", "extras_id", "worlds_id", "rides_id", "faqs_id", "crews_id", "moments_id", "venues_id", "occasions_id", "audit_log_id", "sections_id", "redirects_id", "webhooks_id", "media_id", "translations_id", "users_id", "roles_id", "payload_folders_id") SELECT "id", "order", "parent_id", "path", "pages_id", "offers_id", "events_id", "posts_id", "tickets_id", "extras_id", "worlds_id", "rides_id", "faqs_id", "crews_id", "moments_id", "venues_id", "occasions_id", "audit_log_id", "sections_id", "redirects_id", "webhooks_id", "media_id", "translations_id", "users_id", "roles_id", "payload_folders_id" FROM \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_pages_id_idx\` ON \`payload_locked_documents_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_offers_id_idx\` ON \`payload_locked_documents_rels\` (\`offers_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_events_id_idx\` ON \`payload_locked_documents_rels\` (\`events_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_posts_id_idx\` ON \`payload_locked_documents_rels\` (\`posts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_tickets_id_idx\` ON \`payload_locked_documents_rels\` (\`tickets_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_extras_id_idx\` ON \`payload_locked_documents_rels\` (\`extras_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_worlds_id_idx\` ON \`payload_locked_documents_rels\` (\`worlds_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_rides_id_idx\` ON \`payload_locked_documents_rels\` (\`rides_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_faqs_id_idx\` ON \`payload_locked_documents_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_crews_id_idx\` ON \`payload_locked_documents_rels\` (\`crews_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_moments_id_idx\` ON \`payload_locked_documents_rels\` (\`moments_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_venues_id_idx\` ON \`payload_locked_documents_rels\` (\`venues_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_occasions_id_idx\` ON \`payload_locked_documents_rels\` (\`occasions_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_audit_log_id_idx\` ON \`payload_locked_documents_rels\` (\`audit_log_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_sections_id_idx\` ON \`payload_locked_documents_rels\` (\`sections_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_redirects_id_idx\` ON \`payload_locked_documents_rels\` (\`redirects_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_webhooks_id_idx\` ON \`payload_locked_documents_rels\` (\`webhooks_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_translations_id_idx\` ON \`payload_locked_documents_rels\` (\`translations_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_roles_id_idx\` ON \`payload_locked_documents_rels\` (\`roles_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_payload_folders_id_idx\` ON \`payload_locked_documents_rels\` (\`payload_folders_id\`);`)
  await db.run(sql`ALTER TABLE \`roles\` DROP COLUMN \`permissions_investors\`;`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`site_settings_phones\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`display\` text NOT NULL,
  	\`tel\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_phones_order_idx\` ON \`site_settings_phones\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_phones_parent_id_idx\` ON \`site_settings_phones\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_snow_slots\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`time\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_snow_slots_order_idx\` ON \`site_settings_snow_slots\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_snow_slots_parent_id_idx\` ON \`site_settings_snow_slots\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`pages_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`offers_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`_offers_v_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`events_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`_events_v_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`tickets\` ADD \`online_price\` numeric;`)
  await db.run(sql`ALTER TABLE \`worlds_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`worlds\` ADD \`video\` text;`)
  await db.run(sql`ALTER TABLE \`sections_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`_sections_v_blocks_hero_slides\` ADD \`artwork\` integer;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`cin\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`gstn\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` ADD \`company_line\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`site_settings_phones\`;`)
  await db.run(sql`DROP TABLE \`site_settings_snow_slots\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`offers_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`_offers_v_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`events_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`_events_v_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`tickets\` DROP COLUMN \`online_price\`;`)
  await db.run(sql`ALTER TABLE \`worlds_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`worlds\` DROP COLUMN \`video\`;`)
  await db.run(sql`ALTER TABLE \`sections_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`_sections_v_blocks_hero_slides\` DROP COLUMN \`artwork\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`cin\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`gstn\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` DROP COLUMN \`company_line\`;`)
}

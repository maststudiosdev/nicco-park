import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_integrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`ticketing_mode\` text DEFAULT 'linkout',
  	\`booking_url\` text DEFAULT 'https://tickets.niccoparks.com',
  	\`booking_window_days\` numeric DEFAULT 90,
  	\`same_day_cutoff\` text DEFAULT '23:59',
  	\`max_per_order\` numeric DEFAULT 20,
  	\`semnox_site_id\` text,
  	\`semnox_channel\` text,
  	\`semnox_environment\` text DEFAULT 'test',
  	\`semnox_notes\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_integrations\`("id", "ticketing_mode", "booking_url", "booking_window_days", "same_day_cutoff", "max_per_order", "semnox_site_id", "semnox_channel", "semnox_environment", "semnox_notes", "updated_at", "created_at") SELECT "id", "ticketing_mode", "booking_url", "booking_window_days", "same_day_cutoff", "max_per_order", "semnox_site_id", "semnox_channel", "semnox_environment", "semnox_notes", "updated_at", "created_at" FROM \`integrations\`;`)
  await db.run(sql`DROP TABLE \`integrations\`;`)
  await db.run(sql`ALTER TABLE \`__new_integrations\` RENAME TO \`integrations\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`ALTER TABLE \`tickets\` ADD \`book_url\` text;`)
  await db.run(sql`ALTER TABLE \`tickets\` ADD \`student_url\` text;`)
  await db.run(sql`ALTER TABLE \`tickets\` ADD \`fun_fest_url\` text;`)
  // Existing sites: hand booking over to the ticketing site and fill in each ticket's pages there.
  await db.run(sql`UPDATE \`integrations\` SET \`ticketing_mode\` = 'linkout' WHERE \`ticketing_mode\` = 'demo' OR \`ticketing_mode\` IS NULL;`)
  await db.run(sql`UPDATE \`integrations\` SET \`booking_url\` = 'https://tickets.niccoparks.com' WHERE \`booking_url\` IS NULL OR \`booking_url\` = 'https://bookings.niccoparks.com';`)
  await db.run(sql`UPDATE \`tickets\` SET \`book_url\` = 'https://tickets.niccoparks.com/product/fast-track-entry-dry-park-all-rides/', \`student_url\` = 'https://tickets.niccoparks.com/product/student-offer-entry-only/', \`fun_fest_url\` = 'https://tickets.niccoparks.com/product/fun-fest-entry-dry-park-all-rides/' WHERE \`code\` = 'dry';`)
  await db.run(sql`UPDATE \`tickets\` SET \`book_url\` = 'https://tickets.niccoparks.com/product/fast-track-parks-package/', \`student_url\` = 'https://tickets.niccoparks.com/product/student-offer-parks-package/', \`fun_fest_url\` = 'https://tickets.niccoparks.com/product/fun-fest-parks-package/' WHERE \`code\` = 'pkg';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_integrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`ticketing_mode\` text DEFAULT 'demo',
  	\`booking_url\` text DEFAULT 'https://bookings.niccoparks.com',
  	\`booking_window_days\` numeric DEFAULT 90,
  	\`same_day_cutoff\` text DEFAULT '23:59',
  	\`max_per_order\` numeric DEFAULT 20,
  	\`semnox_site_id\` text,
  	\`semnox_channel\` text,
  	\`semnox_environment\` text DEFAULT 'test',
  	\`semnox_notes\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_integrations\`("id", "ticketing_mode", "booking_url", "booking_window_days", "same_day_cutoff", "max_per_order", "semnox_site_id", "semnox_channel", "semnox_environment", "semnox_notes", "updated_at", "created_at") SELECT "id", "ticketing_mode", "booking_url", "booking_window_days", "same_day_cutoff", "max_per_order", "semnox_site_id", "semnox_channel", "semnox_environment", "semnox_notes", "updated_at", "created_at" FROM \`integrations\`;`)
  await db.run(sql`DROP TABLE \`integrations\`;`)
  await db.run(sql`ALTER TABLE \`__new_integrations\` RENAME TO \`integrations\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`ALTER TABLE \`tickets\` DROP COLUMN \`book_url\`;`)
  await db.run(sql`ALTER TABLE \`tickets\` DROP COLUMN \`student_url\`;`)
  await db.run(sql`ALTER TABLE \`tickets\` DROP COLUMN \`fun_fest_url\`;`)
}

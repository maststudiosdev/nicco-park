import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`bowl_phone_display\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`bowl_phone_tel\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`bowl_phone_display\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`bowl_phone_tel\`;`)
}

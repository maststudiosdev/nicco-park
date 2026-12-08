import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`tickets\` ADD \`was_price\` numeric;`)
  await db.run(sql`ALTER TABLE \`tickets\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`tickets_locales\` ADD \`offer\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`tickets\` DROP COLUMN \`was_price\`;`)
  await db.run(sql`ALTER TABLE \`tickets\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`tickets_locales\` DROP COLUMN \`offer\`;`)
}

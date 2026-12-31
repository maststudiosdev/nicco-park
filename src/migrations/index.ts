import * as migration_20261027_160311_initial from './20261027_160311_initial';
import * as migration_20261027_181631_cms_v2 from './20261027_181631_cms_v2';
import * as migration_20261027_190511_sections_design_blog from './20261027_190511_sections_design_blog';
import * as migration_20261203_060251_ticket_choose from './20261203_060251_ticket_choose';
import * as migration_20261211_063714_ticket_booking_links from './20261211_063714_ticket_booking_links';
import * as migration_20261218_061226_winter_prices_snow_park from './20261218_061226_winter_prices_snow_park';
import * as migration_20261221_052938_investors_corporate from './20261221_052938_investors_corporate';
import * as migration_20261221_125259_events_email from './20261221_125259_events_email';
import * as migration_20261221_130933_bowl_phone from './20261221_130933_bowl_phone';
import * as migration_20261230_125228_food_menus from './20261230_125228_food_menus';

export const migrations = [
  {
    up: migration_20261027_160311_initial.up,
    down: migration_20261027_160311_initial.down,
    name: '20261027_160311_initial',
  },
  {
    up: migration_20261027_181631_cms_v2.up,
    down: migration_20261027_181631_cms_v2.down,
    name: '20261027_181631_cms_v2',
  },
  {
    up: migration_20261027_190511_sections_design_blog.up,
    down: migration_20261027_190511_sections_design_blog.down,
    name: '20261027_190511_sections_design_blog',
  },
  {
    up: migration_20261203_060251_ticket_choose.up,
    down: migration_20261203_060251_ticket_choose.down,
    name: '20261203_060251_ticket_choose',
  },
  {
    up: migration_20261211_063714_ticket_booking_links.up,
    down: migration_20261211_063714_ticket_booking_links.down,
    name: '20261211_063714_ticket_booking_links',
  },
  {
    up: migration_20261218_061226_winter_prices_snow_park.up,
    down: migration_20261218_061226_winter_prices_snow_park.down,
    name: '20261218_061226_winter_prices_snow_park',
  },
  {
    up: migration_20261221_052938_investors_corporate.up,
    down: migration_20261221_052938_investors_corporate.down,
    name: '20261221_052938_investors_corporate',
  },
  {
    up: migration_20261221_125259_events_email.up,
    down: migration_20261221_125259_events_email.down,
    name: '20261221_125259_events_email',
  },
  {
    up: migration_20261221_130933_bowl_phone.up,
    down: migration_20261221_130933_bowl_phone.down,
    name: '20261221_130933_bowl_phone',
  },
  {
    up: migration_20261230_125228_food_menus.up,
    down: migration_20261230_125228_food_menus.down,
    name: '20261230_125228_food_menus'
  },
];

import type { CollectionConfig } from 'payload'
import { allow, anyone } from '../access'
import { orderField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { previewUrl } from '../preview'

/**
 * Food menus on the Food & drink page (/food): one per outlet or cuisine, with
 * the dishes and prices typed out so they are readable and searchable, plus a
 * link to the printed menu board.
 */
export const Menus: CollectionConfig = {
  slug: 'menus',
  labels: { singular: 'Food menu', plural: 'Food menus' },
  admin: {
    group: 'The park',
    useAsTitle: 'title',
    defaultColumns: ['title', 'outlet', 'updatedAt'],
    description: 'Menus on the Food & drink page. Lower "Order" shows first. Prices are in rupees, including GST.',
    livePreview: { url: ({ locale, req }) => previewUrl('/food', locale?.code, req) },
  },
  custom: { area: 'settings' },
  access: {
    read: anyone,
    create: allow('settings', 'edit'),
    update: allow('settings', 'edit'),
    delete: allow('settings', 'full'),
  },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, admin: { width: '50%', description: 'e.g. Beach Café, or Chinese' } },
        { name: 'outlet', label: 'Where', type: 'text', admin: { width: '50%', description: 'Outlet and area, e.g. Wet-O-Wild. Leave empty if not known.' } },
      ],
    },
    {
      name: 'board',
      label: 'Menu board picture',
      type: 'text',
      admin: { description: 'Address of the printed menu board image (https://… or /…). Shown as "See the menu board".' },
      validate: (v: unknown) => (v == null || v === '' || /^(https:\/\/|\/(?![/\\]))/.test(String(v)) ? true : 'Start with https:// or with /'),
    },
    {
      name: 'sections',
      type: 'array',
      labels: { singular: 'Section', plural: 'Sections' },
      fields: [
        { name: 'heading', type: 'text', admin: { description: 'e.g. Rolls, Soup. Leave empty for none.' } },
        {
          name: 'items',
          type: 'array',
          labels: { singular: 'Dish', plural: 'Dishes' },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', type: 'text', required: true, admin: { width: '55%' } },
                { name: 'price', type: 'number', min: 0, admin: { width: '20%' } },
                {
                  name: 'diet',
                  type: 'select',
                  defaultValue: 'none',
                  options: [
                    { label: 'Not marked', value: 'none' },
                    { label: 'Veg', value: 'veg' },
                    { label: 'Non-veg', value: 'nonveg' },
                  ],
                  admin: { width: '25%' },
                },
              ],
            },
          ],
        },
      ],
    },
    orderField,
  ],
}

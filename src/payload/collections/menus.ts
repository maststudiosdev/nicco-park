import type { CollectionConfig } from 'payload'
import { allow, anyone } from '../access'
import { orderField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { previewUrl } from '../preview'

/**
 * Food menus on the Food page (/food), laid out like the old niccoparks.com page:
 * outlet menu boards first, then Indian, Chinese and Snacks. Each has its menu-board
 * picture, with the dishes and prices also typed out for screen readers and search.
 */
export const Menus: CollectionConfig = {
  slug: 'menus',
  labels: { singular: 'Food menu', plural: 'Food menus' },
  admin: {
    group: 'The park',
    useAsTitle: 'title',
    defaultColumns: ['title', 'tab', 'order', 'updatedAt'],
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
      name: 'tab',
      label: 'Shown under',
      type: 'select',
      required: true,
      defaultValue: 'outlets',
      options: [
        { label: 'Outlet menu boards (top of the page)', value: 'outlets' },
        { label: 'Indian', value: 'indian' },
        { label: 'Chinese', value: 'chinese' },
        { label: 'Snacks', value: 'snacks' },
      ],
    },
    {
      name: 'board',
      label: 'Menu board picture',
      type: 'text',
      admin: { description: 'Address of the menu board image (https://… or /…), shown on the page.' },
      validate: (v: unknown) => (v == null || v === '' || /^(https:\/\/|\/(?![/\\]))/.test(String(v)) ? true : 'Start with https:// or with /'),
    },
    {
      type: 'row',
      fields: [
        { name: 'boardWidth', label: 'Picture width (px)', type: 'number', min: 1, admin: { width: '50%' } },
        { name: 'boardHeight', label: 'Picture height (px)', type: 'number', min: 1, admin: { width: '50%' } },
      ],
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

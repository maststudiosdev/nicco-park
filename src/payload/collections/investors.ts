import type { CollectionConfig, Field } from 'payload'
import { allow, anyone } from '../access'
import { orderField } from '../fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { previewUrl } from '../preview'
import { FILING_SECTIONS } from '../../content/types'

/**
 * Investor filings and the Media centre: the parts of the old niccoparks.com
 * that the company's own staff keep adding to (stock exchange filings every
 * quarter, press clippings). Files from the old site stay at their
 * /wp-content/uploads/ address; new ones are uploaded to the media library.
 */

const access = {
  read: anyone,
  create: allow('investors', 'edit'),
  update: allow('investors', 'edit'),
  delete: allow('investors', 'full'),
}

/** A link that goes to a file on this site, the old niccoparks.com, or another https site. */
const validLink = (v: unknown) => (v == null || v === '' || /^(https:\/\/|\/(?![/\\]))/.test(String(v)) ? true : 'Start with https:// or with / for a page on this site.')

/** "Upload a file" or "Link to a file or page", used by filings and album pictures. */
const fileOrLink = (opts: { uploadLabel: string; linkLabel: string; linkHelp: string }): Field[] => [
  {
    name: 'source',
    label: 'Where is it?',
    type: 'radio',
    defaultValue: 'upload',
    options: [
      { label: opts.uploadLabel, value: 'upload' },
      { label: opts.linkLabel, value: 'link' },
    ],
    admin: { layout: 'horizontal' },
  },
  { name: 'file', type: 'upload', relationTo: 'media', admin: { condition: (_, s) => s?.source !== 'link' }, custom: { showIf: { source: 'upload' } } },
  { name: 'url', label: 'Link', type: 'text', validate: validLink, admin: { condition: (_, s) => s?.source === 'link', description: opts.linkHelp }, custom: { showIf: { source: 'link' } } },
]

export const Filings: CollectionConfig = {
  slug: 'filings',
  labels: { singular: 'Investor filing', plural: 'Investor filings' },
  admin: {
    group: 'Investors & corporate',
    useAsTitle: 'title',
    defaultColumns: ['title', 'section', 'group', 'date', 'updatedAt'],
    listSearchableFields: ['title', 'group'],
    description:
      'Every document on the Investors page: results, stock exchange letters, notices, policies. Upload the PDF, pick the section, and for yearly lists type the financial year (e.g. 2026-27). Newest first: set "Filed on" so it sorts to the top.',
    livePreview: { url: ({ locale, req }) => previewUrl('/investors', locale?.code, req) },
  },
  custom: { area: 'investors' },
  access,
  defaultSort: '-date',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'As it should read on the page, e.g. "Financial results for 31.12.2026".' } },
    {
      type: 'row',
      fields: [
        { name: 'section', type: 'select', required: true, index: true, options: FILING_SECTIONS.map((s) => ({ ...s })), admin: { width: '50%' } },
        {
          name: 'group',
          label: 'Year or sub-heading',
          type: 'text',
          index: true,
          admin: { width: '50%', description: 'Financial year like 2026-27, or a sub-heading such as "Details of unpaid dividend". Leave empty for none.' },
        },
      ],
    },
    ...fileOrLink({
      uploadLabel: 'Upload a PDF',
      linkLabel: 'Link (old site, BSE, video)',
      linkHelp: 'Full address, e.g. https://www.bseindia.com/… Files from the old website keep their https://www.niccoparks.com/wp-content/uploads/… address.',
    }),
    {
      type: 'row',
      fields: [
        { name: 'date', label: 'Filed on', type: 'date', index: true, admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } } },
        { name: 'isNew', label: 'Show a "New" badge', type: 'checkbox', admin: { width: '50%' } },
      ],
    },
    { ...orderField, admin: { ...(orderField.admin ?? {}), description: 'Only used when two filings have the same date (lower first).' } } as Field,
  ],
}

export const Albums: CollectionConfig = {
  slug: 'albums',
  labels: { singular: 'Album', plural: 'Media centre albums' },
  admin: {
    group: 'Investors & corporate',
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'date', 'updatedAt'],
    description: 'Photo albums and press clippings on the Media centre page. Newest first.',
    livePreview: { url: ({ locale, req }) => previewUrl('/media-centre', locale?.code, req) },
  },
  custom: { area: 'investors' },
  access,
  defaultSort: '-date',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'kind',
          type: 'select',
          required: true,
          defaultValue: 'gallery',
          options: [
            { label: 'Photo album', value: 'gallery' },
            { label: 'Press clipping', value: 'press' },
          ],
          admin: { width: '50%' },
        },
        { name: 'date', type: 'date', admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } } },
      ],
    },
    { name: 'summary', type: 'textarea', localized: true },
    {
      name: 'images',
      label: 'Pictures',
      type: 'array',
      minRows: 1,
      fields: [
        ...fileOrLink({ uploadLabel: 'Upload', linkLabel: 'Link (old site)', linkHelp: 'Pictures from the old website keep their https://www.niccoparks.com/wp-content/uploads/… address.' }),
        { name: 'alt', label: 'Describe the picture', type: 'text', localized: true },
      ],
    },
    orderField,
  ],
}

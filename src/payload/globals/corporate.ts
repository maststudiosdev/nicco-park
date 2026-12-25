import type { Field, GlobalConfig } from 'payload'
import { allow, anyone, hiddenUnless } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'
import { previewUrl } from '../preview'

const live = (path: string) => ({ url: ({ locale, req }: { locale: { code: string }; req: Parameters<typeof previewUrl>[2] }) => previewUrl(path, locale?.code, req) })

const person = (name: string, label: string, extra: Field[] = []): Field => ({
  name,
  label,
  type: 'array',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'role', type: 'text', localized: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', admin: { width: '50%' } },
        { name: 'phone', type: 'text', admin: { width: '50%' } },
      ],
    },
    ...extra,
  ],
})

/** A picture from the media library, or still at its old niccoparks.com address. */
const picture: Field[] = [
  { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Upload, or leave empty and use the old address below.' } },
  { name: 'url', label: 'Old address', type: 'text', admin: { description: 'https://www.niccoparks.com/wp-content/uploads/…' } },
  { name: 'alt', label: 'Describe the picture', type: 'text', localized: true },
]

/**
 * Corporate, Projects, Certifications and the contact blocks of the Investors
 * page: company text that changes rarely. Filings and albums are collections.
 */
export const Corporate: GlobalConfig = {
  slug: 'corporate',
  label: 'Corporate & investors',
  admin: {
    group: 'Investors & corporate',
    description: 'Company profile, investor contacts, projects, awards, certifications and videos.',
    livePreview: live('/corporate'),
    hidden: hiddenUnless('investors'),
  },
  access: { read: anyone, update: allow('investors', 'edit') },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Company profile',
          fields: [
            { name: 'profile', label: 'Profile paragraphs', type: 'array', fields: [{ name: 'text', type: 'textarea', localized: true, required: true }] },
            {
              type: 'row',
              fields: [
                { name: 'vision', type: 'textarea', localized: true, admin: { width: '33%' } },
                { name: 'mission', type: 'textarea', localized: true, admin: { width: '33%' } },
                { name: 'policy', type: 'textarea', localized: true, admin: { width: '33%' } },
              ],
            },
            {
              name: 'company',
              label: 'About the company',
              type: 'group',
              fields: [
                { name: 'heading', type: 'text', localized: true },
                { name: 'body', type: 'textarea', localized: true },
              ],
            },
            {
              name: 'registeredOffice',
              type: 'group',
              fields: [
                { name: 'name', type: 'text' },
                { name: 'address', type: 'textarea', localized: true },
                {
                  type: 'row',
                  fields: [
                    { name: 'phone', type: 'text', admin: { width: '50%' } },
                    { name: 'email', type: 'email', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'cin', label: 'CIN', type: 'text', admin: { width: '33%' } },
                    { name: 'gstin', label: 'GSTIN', type: 'text', admin: { width: '33%' } },
                    { name: 'bseCode', label: 'BSE scrip code', type: 'text', admin: { width: '33%', description: 'Used for the BSE links on the Investors page.' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Investor contacts',
          fields: [
            person('grievance', 'Investor grievance redressal', [{ name: 'address', type: 'textarea', localized: true }]),
            person('management', 'Key managerial personnel'),
            person('nodalOfficers', 'IEPF nodal officers'),
            {
              name: 'registrar',
              label: 'Registrar & transfer agent',
              type: 'group',
              fields: [
                { name: 'name', type: 'text' },
                { name: 'address', type: 'textarea', localized: true },
                {
                  type: 'row',
                  fields: [
                    { name: 'phone', type: 'text', admin: { width: '33%' } },
                    { name: 'fax', type: 'text', admin: { width: '33%' } },
                    { name: 'email', type: 'email', admin: { width: '33%' } },
                  ],
                },
                { name: 'website', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Projects',
          fields: [
            {
              name: 'projects',
              label: 'Sections',
              type: 'array',
              fields: [
                { name: 'heading', type: 'text', localized: true, required: true },
                { name: 'intro', type: 'textarea', localized: true },
                { name: 'body', label: 'Paragraphs', type: 'array', fields: [{ name: 'text', type: 'textarea', localized: true, required: true }] },
                {
                  name: 'bullets',
                  label: 'Lists',
                  type: 'array',
                  fields: [
                    { name: 'heading', type: 'text', localized: true },
                    { name: 'items', type: 'array', fields: [{ name: 'text', type: 'text', localized: true, required: true }] },
                  ],
                },
              ],
            },
            {
              name: 'awards',
              label: 'Awards & accolades',
              type: 'array',
              fields: [
                { name: 'year', type: 'text', required: true },
                { name: 'items', type: 'array', fields: [{ name: 'text', type: 'textarea', localized: true, required: true }] },
              ],
            },
          ],
        },
        {
          label: 'Certifications',
          fields: [
            { name: 'certificationsIntro', label: 'Intro', type: 'textarea', localized: true },
            {
              name: 'certifications',
              label: 'Standards',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'note', type: 'text', localized: true, admin: { width: '60%' } },
                  ],
                },
              ],
            },
            { name: 'certificateImages', label: 'Certificate scans', type: 'array', fields: picture },
          ],
        },
        {
          label: 'Videos',
          fields: [
            {
              name: 'videos',
              label: 'YouTube videos (Media centre)',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'youtubeId', label: 'YouTube video ID', type: 'text', required: true, validate: (v: unknown) => (/^[\w-]{6,20}$/.test(String(v ?? '')) ? true : 'The part after watch?v= in the YouTube address, e.g. Qt2omifGzmQ.'), admin: { width: '40%' } },
                    { name: 'title', type: 'text', localized: true, admin: { width: '60%' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

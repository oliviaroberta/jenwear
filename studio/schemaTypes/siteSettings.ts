import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  initialValue: {
    phoneNumbers: [{value: ''}],
    openingHours: [],
  },
  fields: [
    defineField({
      name: 'contactEmail',
      title: 'Contact email',
      type: 'string',
      description: 'Public customer support email address.',
      validation: (rule) => rule.email().warning('Enter a valid email address.'),
    }),
    defineField({
      name: 'phoneNumbers',
      title: 'Phone numbers',
      type: 'array',
      description: 'Add all customer-facing phone numbers.',
      of: [defineArrayMember({type: 'phoneNumberItem'})],
      validation: (rule) => rule.min(1).error('Add at least one phone number.'),
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp number',
      type: 'string',
      description:
        'Use the full WhatsApp number in international or local format used by the business.',
    }),
    defineField({
      name: 'instagramHandle',
      title: 'Instagram handle',
      type: 'string',
      description: 'Example: @yourhandle (without the instagram.com link)',
    }),
    defineField({
      name: 'tiktokHandle',
      title: 'TikTok handle',
      type: 'string',
      description: 'Example: @yourhandle (without the tiktok.com link)',
    }),
    defineField({
      name: 'openingHours',
      title: 'Opening hours',
      type: 'array',
      description: 'Add one entry per day or day range.',
      of: [defineArrayMember({type: 'openingHoursItem'})],
    }),
    defineField({
      name: 'announcementBarText',
      title: 'Announcement bar text',
      type: 'string',
      description: 'Short promotional or service message shown at the top of the site.',
      validation: (rule) =>
        rule.max(120).warning('Keep announcement text short so it fits neatly.'),
    }),
  ],
  preview: {
    select: {
      title: 'contactEmail',
      subtitle: 'whatsappNumber',
    },
    prepare({title, subtitle}) {
      return {
        title: 'Site Settings',
        subtitle:
          [title, subtitle].filter(Boolean).join(' • ') || 'Store contact and service settings',
      }
    },
  },
})

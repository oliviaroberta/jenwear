import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  initialValue: {
    announcementBarEnabled: true,
    phoneNumbers: [],
    openingHours: [],
  },
  fieldsets: [
    {name: 'announcement', title: 'Announcement bar', options: {collapsible: true, collapsed: false}},
    {name: 'contact', title: 'Contact details', options: {collapsible: true, collapsed: false}},
    {name: 'messages', title: 'WhatsApp and footer', options: {collapsible: true, collapsed: false}},
    {name: 'social', title: 'Social media', options: {collapsible: true, collapsed: false}},
    {name: 'checkout', title: 'Checkout', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'announcementBarEnabled',
      title: 'Show the announcement bar',
      type: 'boolean',
      description: 'Turn off to hide the thin bar at the very top of every page.',
      initialValue: true,
      fieldset: 'announcement',
    }),
    defineField({
      name: 'announcementBarText',
      title: 'Announcement text',
      type: 'string',
      description: 'The short message in the thin bar at the very top of every page, for example "Free delivery in Accra on orders over GHS 500".',
      validation: (rule) =>
        rule.max(120).warning('Keep the announcement under 120 characters so it fits on one line.'),
      fieldset: 'announcement',
    }),

    defineField({
      name: 'phoneNumbers',
      title: 'Phone numbers',
      type: 'array',
      description: 'Phone numbers customers can call. Shown in the footer and on the Contact page.',
      of: [defineArrayMember({type: 'phoneNumberItem'})],
      fieldset: 'contact',
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp number',
      type: 'string',
      description: 'The number customers message on WhatsApp, in international format with no + or spaces, for example 233244123456.',
      fieldset: 'contact',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Email address',
      type: 'string',
      description: 'The email address customers can write to.',
      validation: (rule) => rule.email().warning('This does not look like an email address.'),
      fieldset: 'contact',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'Where the business is, shown in the footer and on the Contact page, for example "Online store, Ghana".',
      fieldset: 'contact',
    }),
    defineField({
      name: 'openingHours',
      title: 'Opening hours',
      type: 'array',
      description: 'One line per day or day range, for example "Monday – Friday: 9am – 6pm".',
      of: [defineArrayMember({type: 'openingHoursItem'})],
      fieldset: 'contact',
    }),

    defineField({
      name: 'whatsappMessage',
      title: 'WhatsApp greeting',
      type: 'text',
      rows: 2,
      description: 'The message filled in automatically when a customer taps a WhatsApp button. They can still edit it before sending.',
      validation: (rule) => rule.max(300).warning('Keep the greeting under 300 characters.'),
      fieldset: 'messages',
    }),
    defineField({
      name: 'footerTagline',
      title: 'Footer line',
      type: 'text',
      rows: 2,
      description: 'The short line under the JENWEAR logo in the black footer.',
      validation: (rule) => rule.max(160).warning('Keep the footer line under 160 characters.'),
      fieldset: 'messages',
    }),

    defineField({
      name: 'deliveryFee',
      title: 'Delivery fee (GH₵)',
      type: 'number',
      description: 'Added once to every order at checkout, in cedis, for example 30. Use 0 for free delivery.',
      initialValue: 0,
      validation: (rule) => rule.min(0).max(5000),
      fieldset: 'checkout',
    }),

    defineField({
      name: 'instagramHandle',
      title: 'Instagram handle',
      type: 'string',
      description: 'Your Instagram username, for example @jenwear. The link is added automatically.',
      fieldset: 'social',
    }),
    defineField({
      name: 'tiktokHandle',
      title: 'TikTok handle',
      type: 'string',
      description: 'Your TikTok username, for example @jenwear. The link is added automatically.',
      fieldset: 'social',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Site settings',
        subtitle: 'Contact details, announcement, WhatsApp and social media',
      }
    },
  },
})

import {defineField, defineType} from 'sanity'

export const imageWithAltFields = [
  defineField({
    name: 'alt',
    title: 'Description for screen readers',
    type: 'string',
    description: 'A short description of the photo, for example "Model in a black fitted dress". Required for accessibility.',
    validation: (rule) => rule.required().error('Please describe the photo.'),
  }),
]

export const openingHoursItemType = defineType({
  name: 'openingHoursItem',
  title: 'Opening hours line',
  type: 'object',
  fields: [
    defineField({
      name: 'day',
      title: 'Day or days',
      type: 'string',
      description: 'For example "Monday – Friday" or "Saturday".',
      validation: (rule) => rule.required().error('Add the day or day range.'),
    }),
    defineField({
      name: 'hours',
      title: 'Hours',
      type: 'string',
      description: 'For example "9am – 6pm" or "Closed".',
      validation: (rule) => rule.required().error('Add the opening hours.'),
    }),
  ],
  preview: {
    select: {
      title: 'day',
      subtitle: 'hours',
    },
  },
})

/** A title and a short description: used for "Why Jenwear" reasons, how-to-order steps and About values. */
export const contentPairType = defineType({
  name: 'contentPair',
  title: 'Item',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'A short heading for this item.',
      validation: (rule) => rule.required().max(60).error('Add a title of 60 characters or fewer.'),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'One or two sentences of supporting text.',
      validation: (rule) => rule.required().max(220).error('Add a description of 220 characters or fewer.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
})

export const phoneNumberItemType = defineType({
  name: 'phoneNumberItem',
  title: 'Phone number',
  type: 'object',
  fields: [
    defineField({
      name: 'value',
      title: 'Phone number',
      type: 'string',
      description: 'For example 0244 123 456.',
      validation: (rule) => rule.required().error('Phone number is required.'),
    }),
  ],
  preview: {
    select: {
      title: 'value',
    },
  },
})

export const galleryImageType = defineType({
  name: 'galleryImage',
  title: 'Photo',
  type: 'image',
  options: {
    hotspot: true,
  },
  fields: imageWithAltFields,
  preview: {
    select: {
      title: 'alt',
      media: 'asset',
    },
    prepare({title, media}) {
      return {
        title: title || 'Photo',
        media,
      }
    },
  },
})

export const imageWithAltType = defineType({
  name: 'imageWithAlt',
  title: 'Photo',
  type: 'image',
  options: {
    hotspot: true,
  },
  fields: imageWithAltFields,
})

/** One slide of the full-screen homepage banner carousel. */
export const heroSlideType = defineType({
  name: 'heroSlide',
  title: 'Banner slide',
  type: 'object',
  fields: [
    defineField({
      name: 'desktopImage',
      title: 'Photo (computer and tablet)',
      type: 'imageWithAlt',
      description: 'Landscape photo, at least 2400px wide. Keep the subject in the centre.',
      validation: (rule) => rule.required().error('Add a photo for this slide.'),
    }),
    defineField({
      name: 'mobileImage',
      title: 'Photo (phone, optional)',
      type: 'imageWithAlt',
      description: 'Portrait photo, at least 1080px wide, for phones. Leave empty to use the computer photo.',
    }),
    defineField({
      name: 'eyebrow',
      title: 'Small line above the headline',
      type: 'string',
      description: 'A short label, for example "New season". Leave empty to hide it.',
      validation: (rule) => rule.max(40).warning('Keep this short.'),
    }),
    defineField({
      name: 'heading',
      title: 'Headline',
      type: 'string',
      description: 'The main headline on this slide, for example "Effortless, made".',
      validation: (rule) => rule.required().max(60).warning('Keep the headline under 60 characters.'),
    }),
    defineField({
      name: 'italicWord',
      title: 'Word to show in italics',
      type: 'string',
      description: 'One word added after the headline in italics, for example "beautiful". Leave empty for none.',
      validation: (rule) => rule.max(20).warning('Use a single word.'),
    }),
    defineField({
      name: 'text',
      title: 'Short text',
      type: 'text',
      rows: 2,
      description: 'One or two sentences under the headline. Leave empty to hide it.',
      validation: (rule) => rule.max(180).warning('Keep it under 180 characters.'),
    }),
    defineField({
      name: 'buttonLabel',
      title: 'Button text',
      type: 'string',
      description: 'The words on the button, for example "Shop now". Leave empty to hide the button.',
      validation: (rule) => rule.max(24).warning('Keep button text short.'),
    }),
    defineField({
      name: 'buttonLink',
      title: 'Button link',
      type: 'string',
      description: 'Where the button goes. A page on this site, for example /shop or /shop?category=dresses, or a full web address.',
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      media: 'desktopImage',
    },
    prepare({heading, media}) {
      return {
        title: heading || 'Banner slide',
        subtitle: 'Full-screen banner slide',
        media,
      }
    },
  },
})

/** The promotional banner on the homepage and the Contact page. Switch it off to hide it. */
export const promotionalBannerType = defineType({
  name: 'promotionalBanner',
  title: 'Promotional banner',
  type: 'object',
  fields: [
    defineField({
      name: 'enabled',
      title: 'Show the promotional banner',
      type: 'boolean',
      description: 'Turn on to show the banner on the homepage and the Contact page.',
      initialValue: false,
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'The main line of the banner, for example "Free delivery this weekend".',
      validation: (rule) => rule.max(60).warning('Keep the heading under 60 characters.'),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      description: 'One or two sentences under the heading.',
      validation: (rule) => rule.max(200).warning('Keep the text under 200 characters.'),
    }),
    defineField({
      name: 'buttonLabel',
      title: 'Button text',
      type: 'string',
      description: 'The words on the button, for example "Shop now".',
      validation: (rule) => rule.max(30).warning('Keep button text short.'),
    }),
    defineField({
      name: 'buttonLink',
      title: 'Button link',
      type: 'string',
      description: 'Where the button goes on the website, for example /shop or /sale.',
    }),
    defineField({
      name: 'image',
      title: 'Background photo',
      type: 'imageWithAlt',
      description: 'Optional photo behind the banner.',
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      enabled: 'enabled',
    },
    prepare({heading, enabled}) {
      return {
        title: heading || 'Promotional banner',
        subtitle: enabled ? 'Shown on the site' : 'Hidden',
      }
    },
  },
})

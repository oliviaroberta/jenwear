import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  initialValue: {
    bannerPhotos: [],
    whyChooseUsItems: [],
    howToOrderSteps: [
      {title: 'Browse the collection', description: ''},
      {title: 'Add your products to the cart', description: ''},
      {title: 'Complete secure checkout', description: ''},
    ],
    promotionalBanner: {enabled: false},
  },
  fieldsets: [
    {name: 'bannerText', title: 'Banner text (stays the same on every photo)', options: {collapsible: true, collapsed: false}},
    {name: 'bannerPhotos', title: 'Banner slideshow photos', options: {collapsible: true, collapsed: false}},
    {name: 'categories', title: 'Shop by category', options: {collapsible: true, collapsed: false}},
    {name: 'why', title: '"Why Jenwear" section', options: {collapsible: true, collapsed: false}},
    {name: 'howToOrder', title: '"How to order" section', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'bannerEyebrow',
      title: 'Small line above the headline',
      type: 'string',
      description: 'A short label, for example "Welcome to Jenwear". Leave empty to hide it.',
      validation: (rule) => rule.max(40).warning('Keep this short.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerHeading',
      title: 'Headline',
      type: 'string',
      description: 'The big headline on the banner, for example "Fashion, accessories and".',
      validation: (rule) => rule.max(60).warning('Keep the headline under 60 characters.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerItalicWord',
      title: 'Word to show in italics',
      type: 'string',
      description: 'One word added after the headline in italics, for example "lifestyle". Leave empty for none.',
      validation: (rule) => rule.max(20).warning('Use a single word.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerText',
      title: 'Short text',
      type: 'text',
      rows: 2,
      description: 'One or two sentences under the headline (shown on tablets and computers). Leave empty to hide it.',
      validation: (rule) => rule.max(180).warning('Keep it under 180 characters.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerButtonLabel',
      title: 'Button text',
      type: 'string',
      description: 'The words on the button, for example "Shop now". Leave empty to hide the button.',
      validation: (rule) => rule.max(24).warning('Keep button text short.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerButtonLink',
      title: 'Button link',
      type: 'string',
      description: 'Where the button goes, for example /?category=dresses, or a full web address. Leave empty for the shop.',
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerPhotos',
      title: 'Photos',
      type: 'array',
      description:
        'Add as many photos as you like. On every visit the website picks 5 of them at random and slides through them. Leave empty to use random product photos instead. Wide (landscape) photos with the outfit in the centre look best.',
      of: [defineArrayMember({type: 'imageWithAlt'})],
      options: {layout: 'grid'},
      validation: (rule) => rule.max(30).warning('More than 30 photos makes the page slower to edit.'),
      fieldset: 'bannerPhotos',
    }),
    // Replaced by the banner text and photos above. Hidden; kept so older content is not lost.
    defineField({
      name: 'heroSlides',
      title: 'Old banner slides',
      type: 'array',
      of: [defineArrayMember({type: 'heroSlide'})],
      hidden: true,
    }),

    defineField({
      name: 'featuredCategories',
      title: 'Categories to show',
      type: 'array',
      description: 'Choose which categories appear on the homepage, in order. Leave empty to show all.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
      validation: (rule) => rule.unique(),
      fieldset: 'categories',
    }),
    defineField({
      name: 'featuredProducts',
      title: 'Featured products',
      type: 'array',
      description: 'Products highlighted on the homepage.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'product'}]})],
      validation: (rule) => rule.unique(),
    }),

    defineField({
      name: 'whyHeading',
      title: 'Section heading',
      type: 'string',
      description: 'The heading above the reasons to choose Jenwear, for example "Made to make you feel good".',
      validation: (rule) => rule.max(60).warning('Keep the heading under 60 characters.'),
      fieldset: 'why',
    }),
    defineField({
      name: 'whyChooseUsItems',
      title: 'Reasons (up to 4)',
      type: 'array',
      description: 'Four short reasons to choose Jenwear. Each has a title and a description.',
      of: [defineArrayMember({type: 'contentPair'})],
      validation: (rule) => rule.max(4).warning('The page shows four reasons. Extra ones are not shown.'),
      fieldset: 'why',
    }),

    defineField({
      name: 'howToOrderHeading',
      title: 'Section heading',
      type: 'string',
      description: 'The heading above the ordering steps, for example "Ordering through the website is simple".',
      validation: (rule) => rule.max(80).warning('Keep the heading under 80 characters.'),
      fieldset: 'howToOrder',
    }),
    defineField({
      name: 'howToOrderSteps',
      title: 'Steps',
      type: 'array',
      description: 'The steps in order. Each step has a short title and an optional description.',
      of: [defineArrayMember({type: 'contentPair'})],
      validation: (rule) => rule.min(1).error('Add at least one step.'),
      fieldset: 'howToOrder',
    }),

    defineField({
      name: 'promotionalBanner',
      title: 'Promotional banner',
      type: 'promotionalBanner',
      description: 'A banner that appears on the home page and the Contact page. Switch it on when you have an offer to show.',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Home page',
        subtitle: 'Banner slides, categories, reasons, ordering steps and banner',
      }
    },
  },
})

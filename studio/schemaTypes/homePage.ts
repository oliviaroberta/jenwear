import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  initialValue: {
    heroSlides: [],
    whyChooseUsItems: [],
    howToOrderSteps: [
      {title: 'Browse the collection', description: ''},
      {title: 'Add your products to the cart', description: ''},
      {title: 'Complete secure checkout', description: ''},
    ],
    promotionalBanner: {enabled: false},
  },
  fieldsets: [
    {name: 'hero', title: 'Top of the page (banner slideshow)', options: {collapsible: true, collapsed: false}},
    {name: 'categories', title: 'Shop by category', options: {collapsible: true, collapsed: false}},
    {name: 'why', title: '"Why Jenwear" section', options: {collapsible: true, collapsed: false}},
    {name: 'howToOrder', title: '"How to order" section', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'heroSlides',
      title: 'Banner slides (1 to 5)',
      type: 'array',
      description:
        'The full-screen photos at the top of the home page. They change automatically every few seconds. The first slide is shown first.',
      of: [defineArrayMember({type: 'heroSlide'})],
      validation: (rule) =>
        rule
          .min(1)
          .error('Add at least one banner slide.')
          .max(5)
          .warning('Use up to five slides. Extra slides are not shown.'),
      fieldset: 'hero',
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

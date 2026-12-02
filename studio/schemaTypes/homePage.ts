import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Homepage Content',
  type: 'document',
  icon: HomeIcon,
  initialValue: {
    whyChooseUsItems: [],
    howToOrderSteps: [
      {title: 'Browse the collection', description: ''},
      {title: 'Add your products to the cart', description: ''},
      {title: 'Complete secure checkout', description: ''},
    ],
  },
  fields: [
    defineField({
      name: 'heroHeading',
      title: 'Hero heading',
      type: 'string',
      description: 'Main headline shown at the top of the homepage.',
      validation: (rule) => rule.max(90).warning('Shorter hero headings are easier to scan.'),
    }),
    defineField({
      name: 'heroSubtext',
      title: 'Hero subtext',
      type: 'text',
      rows: 3,
      description: 'Supporting text below the hero heading.',
      validation: (rule) => rule.max(220).warning('Keep hero subtext concise.'),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero image',
      type: 'imageWithAlt',
      description: 'Main homepage image.',
    }),
    defineField({
      name: 'featuredCategories',
      title: 'Featured categories',
      type: 'array',
      description: 'Categories highlighted on the homepage.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
      validation: (rule) => rule.unique(),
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
      name: 'whyChooseUsItems',
      title: 'Why choose us items',
      type: 'array',
      description: 'Short reasons customers should choose the brand.',
      of: [defineArrayMember({type: 'contentPair'})],
      validation: (rule) => rule.min(1).error('Add at least one reason to choose the brand.'),
    }),
    defineField({
      name: 'brandStatement',
      title: 'Brand statement',
      type: 'text',
      rows: 5,
      description: 'Short section introducing the personality of the brand.',
    }),
    defineField({
      name: 'brandStatementImage',
      title: 'Brand statement image',
      type: 'imageWithAlt',
      description: 'Lifestyle or product image paired with the brand statement.',
    }),
    defineField({
      name: 'howToOrderSteps',
      title: 'How to order steps',
      type: 'array',
      description: 'Simple steps explaining the ordering process.',
      of: [defineArrayMember({type: 'contentPair'})],
      validation: (rule) => rule.min(1).error('Add at least one ordering step.'),
    }),
  ],
  preview: {
    select: {
      title: 'heroHeading',
      subtitle: 'heroSubtext',
      media: 'heroImage',
    },
    prepare({title, subtitle, media}) {
      return {
        title: 'Homepage Content',
        subtitle: title || subtitle || 'Homepage sections and featured content',
        media,
      }
    },
  },
})

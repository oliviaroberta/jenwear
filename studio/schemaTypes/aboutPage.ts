import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  icon: InfoOutlineIcon,
  fieldsets: [
    {name: 'story', title: 'Our story', options: {collapsible: true, collapsed: false}},
    {name: 'values', title: 'Values', options: {collapsible: true, collapsed: false}},
    {name: 'closing', title: 'Closing section', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'storyHeading',
      title: 'Story heading',
      type: 'string',
      description: 'The main heading of the About page, for example "Meet Jenwear".',
      validation: (rule) => rule.max(60).warning('Keep the heading under 60 characters.'),
      fieldset: 'story',
    }),
    defineField({
      name: 'storyParagraphs',
      title: 'Story paragraphs',
      type: 'array',
      description: 'The story, one paragraph per entry. Two or three paragraphs work best.',
      of: [defineArrayMember({type: 'text', rows: 4})],
      fieldset: 'story',
    }),
    defineField({
      name: 'storyPhoto',
      title: 'Story photo',
      type: 'imageWithAlt',
      description: 'A photo shown beside the story, such as the founder or a favourite product. Portrait photos suit this space best.',
      fieldset: 'story',
    }),
    defineField({
      name: 'founderName',
      title: 'Founder name',
      type: 'string',
      description: 'Shown under the story, followed by "Founder". For example, the founder\'s name.',
      fieldset: 'story',
    }),

    defineField({
      name: 'brandStatement',
      title: 'Brand statement',
      type: 'text',
      rows: 3,
      description: 'A short line in large italics that sums up the brand.',
      validation: (rule) => rule.max(220).warning('Keep the statement under 220 characters.'),
      fieldset: 'values',
    }),
    defineField({
      name: 'values',
      title: 'Values (3)',
      type: 'array',
      description: 'Three values shown in columns, each with a title and a short description.',
      of: [defineArrayMember({type: 'contentPair'})],
      validation: (rule) => rule.max(3).warning('The page shows three values. Extra ones are not shown.'),
      fieldset: 'values',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'Closing heading',
      type: 'string',
      description: 'The heading of the box at the bottom of the About page.',
      validation: (rule) => rule.max(60).warning('Keep the heading under 60 characters.'),
      fieldset: 'closing',
    }),
    defineField({
      name: 'ctaText',
      title: 'Closing text',
      type: 'text',
      rows: 2,
      description: 'The sentence under the closing heading.',
      validation: (rule) => rule.max(200).warning('Keep it under 200 characters.'),
      fieldset: 'closing',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'About page',
        subtitle: 'Story, brand statement, values and closing section',
      }
    },
  },
})

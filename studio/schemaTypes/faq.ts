import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {defineField, defineType} from 'sanity'

export const faqType = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  icon: HelpCircleIcon,
  initialValue: {
    sortOrder: 0,
  },
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      description: 'The question a customer might ask, written the way they would ask it.',
      validation: (rule) => rule.required().max(160).error('Add a question of 160 characters or fewer.'),
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      description: 'The answer, in plain language. Two or three sentences is ideal.',
      validation: (rule) => rule.required().max(600).error('Add an answer of 600 characters or fewer.'),
    }),
    defineField({
      name: 'sortOrder',
      title: 'Order',
      type: 'number',
      description: 'Lower numbers appear first. Use 1, 2, 3 and so on.',
      initialValue: 0,
      validation: (rule) => rule.required().min(0).error('Order must be 0 or more.'),
    }),
  ],
  orderings: [
    {
      title: 'Order on the page',
      name: 'sortOrderAsc',
      by: [
        {field: 'sortOrder', direction: 'asc'},
        {field: 'question', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'answer',
    },
  },
})

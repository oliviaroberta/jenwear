import {PackageIcon} from '@sanity/icons/Package'
import {defineField, defineType} from 'sanity'

export const deliveryReturnsType = defineType({
  name: 'deliveryReturns',
  title: 'Delivery & returns',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Page heading',
      type: 'string',
      description: 'The heading at the top of the Delivery & returns page.',
      validation: (rule) => rule.max(60).warning('Keep the heading under 60 characters.'),
    }),
    defineField({
      name: 'body',
      title: 'Page text',
      type: 'array',
      description:
        'Write the delivery areas, delivery times, costs and return policy here. Use headings for each topic and bullet points for lists.',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Paragraph', value: 'normal'},
            {title: 'Heading', value: 'h2'},
            {title: 'Sub-heading', value: 'h3'},
          ],
          lists: [
            {title: 'Bullet list', value: 'bullet'},
            {title: 'Numbered list', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'Web address',
                    description: 'Full address, for example https://example.com',
                  },
                ],
              },
            ],
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Delivery & returns',
        subtitle: 'Delivery areas, costs, times and the return policy',
      }
    },
  },
})

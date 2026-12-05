import {defineField, defineType} from 'sanity'

export const customerReviewType = defineType({
  name: 'customerReview',
  title: 'Customer review',
  type: 'document',
  initialValue: {
    featured: true,
    sortOrder: 0,
  },
  fields: [
    defineField({
      name: 'customerName',
      title: 'Customer name',
      type: 'string',
      description: 'The customer\'s first name or the name they want shown.',
      validation: (rule) => rule.required().error('Add the customer name.'),
    }),
    defineField({
      name: 'review',
      title: 'Review',
      type: 'text',
      rows: 4,
      description: 'What the customer said, in their own words where possible.',
      validation: (rule) => rule.required().max(400).error('Add the review text, 400 characters or fewer.'),
    }),
    defineField({
      name: 'rating',
      title: 'Stars',
      type: 'number',
      description: 'How many stars the customer gave, from 1 to 5.',
      options: {
        list: [
          {title: '1 star', value: 1},
          {title: '2 stars', value: 2},
          {title: '3 stars', value: 3},
          {title: '4 stars', value: 4},
          {title: '5 stars', value: 5},
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required().min(1).max(5).error('Choose between 1 and 5 stars.'),
    }),
    defineField({
      name: 'customerImage',
      title: 'Customer photo',
      type: 'imageWithAlt',
      description: 'Optional photo of the customer. Shown beside the review.',
    }),
    defineField({
      name: 'reviewImage',
      title: 'Photo of the outfit',
      type: 'imageWithAlt',
      description: 'Optional photo of the outfit or product, shown with the review.',
    }),
    defineField({
      name: 'reviewVideo',
      title: 'Video',
      type: 'videoWithMetadata',
      description: 'Optional short video (under 30 seconds) to show with the review.',
    }),
    defineField({
      name: 'product',
      title: 'Product',
      type: 'reference',
      to: [{type: 'product'}],
      description: 'Optional. The product the customer bought, shown under their name.',
    }),
    defineField({
      name: 'featured',
      title: 'Show on the website',
      type: 'boolean',
      description: 'Turn off to hide this review without deleting it.',
      initialValue: true,
    }),
    defineField({
      name: 'sortOrder',
      title: 'Order',
      type: 'number',
      description: 'Lower numbers appear first.',
      initialValue: 0,
      validation: (rule) => rule.required().min(0).error('Order must be 0 or more.'),
    }),
  ],
  preview: {
    select: {
      title: 'customerName',
      rating: 'rating',
      productName: 'product.name',
      media: 'customerImage',
      featured: 'featured',
    },
    prepare({title, rating, productName, media, featured}) {
      const stars = typeof rating === 'number' && rating > 0 ? `${rating} of 5 stars` : 'No stars'

      return {
        title: title || 'Customer review',
        subtitle: [stars, productName ? `For ${productName}` : 'General review', featured === false ? 'Hidden' : '']
          .filter(Boolean)
          .join(' - '),
        media,
      }
    },
  },
})

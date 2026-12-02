import {defineField, defineType} from 'sanity'

export const customerReviewType = defineType({
  name: 'customerReview',
  title: 'Customer Review',
  type: 'document',
  initialValue: {
    featured: true,
    showInGallery: true,
    sortOrder: 0,
  },
  fields: [
    defineField({
      name: 'customerName',
      title: 'Customer name',
      type: 'string',
      validation: (rule) => rule.required().error('Customer name is required.'),
    }),
    defineField({
      name: 'review',
      title: 'Review',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required().error('Review text is required.'),
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      description: 'Choose a star rating from 1 to 5.',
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
      validation: (rule) =>
        rule.required().min(1).max(5).error('Rating must be between 1 and 5.'),
    }),
    defineField({
      name: 'customerImage',
      title: 'Customer image',
      type: 'imageWithAlt',
      description: 'Optional customer photo for the review.',
    }),
    defineField({
      name: 'reviewImage',
      title: 'Review image',
      type: 'imageWithAlt',
      description: 'Optional product or customer image shown with this review.',
    }),
    defineField({
      name: 'reviewVideo',
      title: 'Review video',
      type: 'videoWithMetadata',
      description:
        'Optional customer or product video for this review. Keep clips short, compressed, and add a poster image where possible.',
    }),
    defineField({
      name: 'product',
      title: 'Product',
      type: 'reference',
      to: [{type: 'product'}],
      description: 'Optionally link this review to a product.',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Controls whether the review appears on the website.',
      initialValue: true,
    }),
    defineField({
      name: 'showInGallery',
      title: 'Show in Gallery page',
      type: 'boolean',
      description: 'Controls whether this featured review also appears on the public Gallery page.',
      initialValue: true,
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      initialValue: 0,
      validation: (rule) => rule.required().min(0).error('Sort order must be 0 or more.'),
    }),
  ],
  preview: {
    select: {
      title: 'customerName',
      rating: 'rating',
      productName: 'product.name',
      media: 'customerImage',
      showInGallery: 'showInGallery',
    },
    prepare({title, rating, productName, media, showInGallery}) {
      const stars = typeof rating === 'number' && rating > 0 ? `${rating}/5 stars` : 'No rating'

      return {
        title: title || 'Customer review',
        subtitle: [
          stars,
          productName ? `For ${productName}` : 'General review',
          showInGallery ? 'Gallery enabled' : '',
        ]
          .filter(Boolean)
          .join(' - '),
        media,
      }
    },
  },
})

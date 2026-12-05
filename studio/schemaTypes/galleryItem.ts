import {defineField, defineType} from 'sanity'

export const galleryItemType = defineType({
  name: 'galleryItem',
  title: 'Client Cam item',
  type: 'document',
  initialValue: {
    mediaType: 'Image',
    featured: false,
    visible: true,
    sortOrder: 0,
  },
  fields: [
    defineField({
      name: 'title',
      title: 'Internal title',
      type: 'string',
      description: 'A name for this item so you can find it in the studio. Customers do not see it.',
      validation: (rule) => rule.required().error('Add a title so you can find this item later.'),
    }),
    defineField({
      name: 'mediaType',
      title: 'Photo or video',
      type: 'string',
      description: 'Choose whether this item is a photo or a short video.',
      options: {
        list: [
          {title: 'Photo', value: 'Image'},
          {title: 'Video', value: 'Video'},
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required().error('Choose photo or video.'),
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'imageWithAlt',
      description: 'The customer photo. Use a portrait or square photo for the best fit.',
      hidden: ({document}) => document?.mediaType !== 'Image',
      validation: (rule) =>
        rule.custom((value, context) => {
          const document = context.document as {mediaType?: string} | undefined
          if (document?.mediaType !== 'Image') return true
          return value ? true : 'Add a photo when the item is a photo.'
        }),
    }),
    defineField({
      name: 'video',
      title: 'Video',
      type: 'videoWithMetadata',
      description: 'A short video clip. Keep it under 30 seconds.',
      hidden: ({document}) => document?.mediaType !== 'Video',
      validation: (rule) =>
        rule.custom((value, context) => {
          const document = context.document as {mediaType?: string} | undefined
          if (document?.mediaType !== 'Video') return true
          return value ? true : 'Add a video when the item is a video.'
        }),
    }),
    defineField({
      name: 'customerName',
      title: 'Customer name',
      type: 'string',
      description: 'The customer\'s first name, shown under the photo. Leave empty to show the photo without a name.',
    }),
    defineField({
      name: 'instagramHandle',
      title: 'Customer Instagram handle',
      type: 'string',
      description: 'The customer\'s Instagram username without the @, for example ama.styles. Shown and linked on the Client Cam page.',
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'text',
      rows: 2,
      description: 'Optional short note shown in the photo viewer under the customer name, for example "Wearing the black midi dress to a wedding".',
      validation: (rule) => rule.max(200).warning('Keep the caption under 200 characters.'),
    }),
    defineField({
      name: 'product',
      title: 'Product in the photo',
      type: 'reference',
      to: [{type: 'product'}],
      description: 'Choose the product shown. The "Shop this look" button will link to it.',
    }),
    defineField({
      name: 'featured',
      title: 'Show on the home page',
      type: 'boolean',
      initialValue: false,
      description: 'Turn on to show this item in the Client Cam strip on the home page. Up to six are shown.',
    }),
    defineField({
      name: 'visible',
      title: 'Show on the website',
      type: 'boolean',
      initialValue: true,
      description: 'Turn off to hide this item from the Client Cam page without deleting it.',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Order',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first. Items with the same number show newest first.',
      validation: (rule) => rule.required().min(0).error('Order must be 0 or more.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      mediaType: 'mediaType',
      customerName: 'customerName',
      imageMedia: 'image',
      posterMedia: 'video.posterImage',
    },
    prepare({title, mediaType, customerName, imageMedia, posterMedia}) {
      return {
        title: title || 'Client Cam item',
        subtitle: [mediaType === 'Video' ? 'Video' : 'Photo', customerName ? `Customer: ${customerName}` : 'No customer name']
          .filter(Boolean)
          .join(' - '),
        media: imageMedia || posterMedia,
      }
    },
  },
})

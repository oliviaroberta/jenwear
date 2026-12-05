import {defineField, defineType} from 'sanity'

export const galleryItemType = defineType({
  name: 'galleryItem',
  title: 'Gallery Item',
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
      title: 'Title',
      type: 'string',
      description: 'Short title for the gallery item.',
      validation: (rule) => rule.required().error('Title is required.'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Used for stable identification and future deep-linking.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required().error('Slug is required.'),
    }),
    defineField({
      name: 'mediaType',
      title: 'Media type',
      type: 'string',
      options: {
        list: [
          {title: 'Image', value: 'Image'},
          {title: 'Video', value: 'Video'},
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required().error('Select whether this is an image or a video.'),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'imageWithAlt',
      hidden: ({document}) => document?.mediaType !== 'Image',
      validation: (rule) =>
        rule.custom((value, context) => {
          const document = context.document as {mediaType?: string} | undefined
          if (document?.mediaType !== 'Image') return true
          return value ? true : 'Add an image when Media type is Image.'
        }),
    }),
    defineField({
      name: 'video',
      title: 'Video',
      type: 'videoWithMetadata',
      hidden: ({document}) => document?.mediaType !== 'Video',
      validation: (rule) =>
        rule.custom((value, context) => {
          const document = context.document as {mediaType?: string} | undefined
          if (document?.mediaType !== 'Video') return true
          return value ? true : 'Add a video when Media type is Video.'
        }),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'text',
      rows: 3,
      description: 'Optional supporting text shown below the media.',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'category'}],
      description: 'Optional related category for filtering and linking.',
    }),
    defineField({
      name: 'product',
      title: 'Product',
      type: 'reference',
      to: [{type: 'product'}],
      description: 'Optional related product for cross-linking.',
    }),
    defineField({
      name: 'customerName',
      title: 'Customer name',
      type: 'string',
      description: 'Use when the media was submitted by a customer.',
    }),
    defineField({
      name: 'instagramHandle',
      title: 'Instagram handle',
      type: 'string',
      description: 'Optional. Without the @, for example "ama.styles". Shown and linked on the Client Cam.',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
      description: 'Featured items appear near the top of the public gallery.',
    }),
    defineField({
      name: 'visible',
      title: 'Visible on website',
      type: 'boolean',
      initialValue: true,
      description: 'Turn this off to hide the item from the public gallery without deleting it.',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first.',
      validation: (rule) => rule.required().min(0).error('Sort order must be 0 or more.'),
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
        title: title || 'Gallery item',
        subtitle: [mediaType, customerName ? `Customer: ${customerName}` : 'Brand media']
          .filter(Boolean)
          .join(' - '),
        media: imageMedia || posterMedia,
      }
    },
  },
})

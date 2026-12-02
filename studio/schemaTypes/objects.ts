import {defineArrayMember, defineField, defineType} from 'sanity'

export const imageWithAltFields = [
  defineField({
    name: 'alt',
    title: 'Alt text',
    type: 'string',
    description: 'Describe the image for accessibility and SEO.',
    validation: (rule) => rule.required().error('Alt text is required.'),
  }),
]

export const openingHoursItemType = defineType({
  name: 'openingHoursItem',
  title: 'Opening Hours Item',
  type: 'object',
  fields: [
    defineField({
      name: 'day',
      title: 'Day',
      type: 'string',
      validation: (rule) => rule.required().error('Add the day or day range.'),
    }),
    defineField({
      name: 'hours',
      title: 'Hours',
      type: 'string',
      validation: (rule) => rule.required().error('Add the opening hours.'),
    }),
  ],
  preview: {
    select: {
      title: 'day',
      subtitle: 'hours',
    },
  },
})

export const contentPairType = defineType({
  name: 'contentPair',
  title: 'Content Pair',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().error('Title is required.'),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().error('Description is required.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
})

export const phoneNumberItemType = defineType({
  name: 'phoneNumberItem',
  title: 'Phone Number',
  type: 'object',
  fields: [
    defineField({
      name: 'value',
      title: 'Phone number',
      type: 'string',
      validation: (rule) => rule.required().error('Phone number is required.'),
    }),
  ],
  preview: {
    select: {
      title: 'value',
    },
  },
})

export const galleryImageType = defineType({
  name: 'galleryImage',
  title: 'Gallery Image',
  type: 'image',
  options: {
    hotspot: true,
  },
  fields: imageWithAltFields,
  preview: {
    select: {
      title: 'alt',
      media: 'asset',
    },
    prepare({title, media}) {
      return {
        title: title || 'Gallery image',
        media,
      }
    },
  },
})

export const imageWithAltType = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  options: {
    hotspot: true,
  },
  fields: imageWithAltFields,
})

export const arrayHelpers = {
  phoneNumberMember: defineArrayMember({type: 'phoneNumberItem'}),
  openingHoursMember: defineArrayMember({type: 'openingHoursItem'}),
  contentPairMember: defineArrayMember({type: 'contentPair'}),
  galleryImageMember: defineArrayMember({type: 'galleryImage'}),
}

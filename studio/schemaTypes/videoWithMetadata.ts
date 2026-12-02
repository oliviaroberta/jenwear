import {defineField, defineType} from 'sanity'

export const videoWithMetadataType = defineType({
  name: 'videoWithMetadata',
  title: 'Video',
  type: 'object',
  initialValue: {
    autoplay: false,
    loop: false,
  },
  fields: [
    defineField({
      name: 'videoFile',
      title: 'Video file',
      type: 'file',
      description:
        'Upload a short compressed MP4, ideally 10-30 seconds and under 25 MB. Use MP4/H.264 where possible and compress large videos before uploading.',
      options: {
        accept: 'video/mp4',
      },
      validation: (rule) => rule.required().error('A video file is required.'),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Optional internal label for this video clip.',
    }),
    defineField({
      name: 'posterImage',
      title: 'Poster image',
      type: 'imageWithAlt',
      description:
        'Optional image displayed before the video starts. Add one when possible, especially for slower mobile networks.',
    }),
    defineField({
      name: 'accessibilityLabel',
      title: 'Accessibility label',
      type: 'string',
      description:
        'Briefly describe the video for accessibility, for example "Close-up of the product being applied".',
      validation: (rule) => rule.required().error('An accessibility label is required.'),
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay',
      type: 'boolean',
      initialValue: false,
      description: 'Use carefully. Autoplay videos will always be muted on the website.',
    }),
    defineField({
      name: 'loop',
      title: 'Loop',
      type: 'boolean',
      initialValue: false,
      description: 'Enable this if the clip should repeat continuously when played.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      accessibilityLabel: 'accessibilityLabel',
      originalFilename: 'videoFile.asset.originalFilename',
      media: 'posterImage',
    },
    prepare({title, accessibilityLabel, originalFilename, media}) {
      return {
        title: title || accessibilityLabel || 'Video',
        subtitle: originalFilename || 'Short MP4 clip',
        media,
      }
    },
  },
})

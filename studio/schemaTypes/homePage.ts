import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  initialValue: {
    bannerPhotos: [],
  },
  fieldsets: [
    {name: 'bannerText', title: 'Banner text (stays the same on every photo)', options: {collapsible: true, collapsed: false}},
    {name: 'bannerPhotos', title: 'Banner slideshow photos', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'bannerEyebrow',
      title: 'Small line above the headline',
      type: 'string',
      description: 'A short label, for example "Welcome to Jenwear". Leave empty to hide it.',
      validation: (rule) => rule.max(40).warning('Keep this short.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerHeading',
      title: 'Headline',
      type: 'string',
      description: 'The big headline on the banner, for example "Fashion, accessories and".',
      validation: (rule) => rule.max(60).warning('Keep the headline under 60 characters.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerItalicWord',
      title: 'Word to show in italics',
      type: 'string',
      description: 'One word added after the headline in italics, for example "lifestyle". Leave empty for none.',
      validation: (rule) => rule.max(20).warning('Use a single word.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerText',
      title: 'Short text',
      type: 'text',
      rows: 2,
      description: 'One or two sentences under the headline (shown on tablets and computers). Leave empty to hide it.',
      validation: (rule) => rule.max(180).warning('Keep it under 180 characters.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerButtonLabel',
      title: 'Button text',
      type: 'string',
      description: 'The words on the button, for example "Shop now". Leave empty to hide the button.',
      validation: (rule) => rule.max(24).warning('Keep button text short.'),
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerButtonLink',
      title: 'Button link',
      type: 'string',
      description: 'Where the button goes, for example /?category=dresses, or a full web address. Leave empty for the shop.',
      fieldset: 'bannerText',
    }),
    defineField({
      name: 'bannerPhotos',
      title: 'Photos',
      type: 'array',
      description:
        'Add as many photos as you like. On every visit the website picks 5 of them at random and slides through them. Leave empty to use random product photos instead. Wide (landscape) photos with the outfit in the centre look best.',
      of: [defineArrayMember({type: 'imageWithAlt'})],
      options: {layout: 'grid'},
      validation: (rule) => rule.max(30).warning('More than 30 photos makes the page slower to edit.'),
      fieldset: 'bannerPhotos',
    }),
    // Replaced by the banner text and photos above. Hidden; kept so older content is not lost.
    defineField({
      name: 'heroSlides',
      title: 'Old banner slides',
      type: 'array',
      of: [defineArrayMember({type: 'heroSlide'})],
      hidden: true,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Home page',
        subtitle: 'Banner text and slideshow photos at the top of the shop',
      }
    },
  },
})

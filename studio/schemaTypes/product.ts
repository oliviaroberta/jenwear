import {PackageIcon} from '@sanity/icons/Package'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  icon: PackageIcon,
  initialValue: {
    inStock: true,
    featured: false,
    bestseller: false,
    newArrival: false,
    onSale: false,
    sortOrder: 0,
  },
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Product name shown in the storefront.',
      validation: (rule) => rule.required().error('Product name is required.'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Used for product URLs.',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (rule) => rule.required().error('Slug is required.'),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'category'}],
      description: 'Choose the category this product belongs to.',
      validation: (rule) => rule.required().error('Category is required.'),
    }),
    defineField({
      name: 'price',
      title: 'Price (GHS)',
      type: 'number',
      description: 'Enter the selling price in Ghana cedis.',
      validation: (rule) => rule.required().min(0).error('Price must be 0 or more.'),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'imageWithAlt',
      description: 'Primary product image used on cards and detail pages.',
      validation: (rule) => rule.required().error('Main image is required.'),
    }),
    defineField({
      name: 'galleryImages',
      title: 'Gallery images',
      type: 'array',
      description: 'Optional extra images for product detail pages.',
      of: [defineArrayMember({type: 'galleryImage'})],
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 3,
      description: 'Short supporting text for cards and previews.',
      validation: (rule) =>
        rule.max(220).warning('Short descriptions work best under 220 characters.'),
    }),
    defineField({
      name: 'fullDescription',
      title: 'Full description',
      type: 'text',
      rows: 6,
      description: 'Longer product details for the product page.',
    }),
    defineField({
      name: 'inStock',
      title: 'In stock',
      type: 'boolean',
      description: 'Turn off when the item is unavailable.',
      initialValue: true,
    }),
    defineField({
      name: 'featured',
      title: 'Featured product',
      type: 'boolean',
      description: 'Shown first in the "For you" tab on the shop page.',
      initialValue: false,
    }),
    defineField({
      name: 'bestseller',
      title: 'Bestseller',
      type: 'boolean',
      description: 'Tick this to show the product in the "Bestsellers" tab on the shop page.',
      initialValue: false,
    }),
    defineField({
      name: 'newArrival',
      title: 'New Arrival',
      type: 'boolean',
      description:
        'Enable this for newly launched products so they appear in the "New in" tab on the shop page. Turn it off when the product should leave that section.',
      initialValue: false,
    }),
    defineField({
      name: 'launchDate',
      title: 'Launch Date',
      type: 'date',
      description:
        'Optional date used to arrange New Arrival products, with the newest appearing first. Add this when New Arrival is enabled.',
      hidden: ({document}) => !document?.newArrival,
    }),
    defineField({
      name: 'onSale',
      title: 'On Sale',
      type: 'boolean',
      description: 'Enable this to display the product on the Sale page.',
      initialValue: false,
    }),
    defineField({
      name: 'salePrice',
      title: 'Sale price (GHS)',
      type: 'number',
      description: 'Discounted selling price in Ghana cedis.',
      hidden: ({document}) => !document?.onSale,
      validation: (rule) =>
        rule.min(0).custom((value, context) => {
          const document = context.document as {onSale?: boolean; price?: number} | undefined

          if (!document?.onSale) {
            return true
          }

          if (typeof value !== 'number') {
            return 'Sale price is required when On Sale is enabled.'
          }

          if (typeof document.price === 'number' && value >= document.price) {
            return 'Sale price must be lower than the normal product price.'
          }

          return true
        }),
    }),
    defineField({
      name: 'sizes',
      title: 'Sizes',
      type: 'array',
      description: 'Optional. Add the sizes this product comes in and whether each one is in stock. Leave empty for one-size products.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'productSize',
          fields: [
            defineField({
              name: 'size',
              title: 'Size',
              type: 'string',
              description: 'For example S, M, L, XL or 8, 10, 12.',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'inStock', title: 'In stock', type: 'boolean', initialValue: true}),
          ],
          preview: {
            select: {title: 'size', inStock: 'inStock'},
            prepare({title, inStock}) {
              return {title, subtitle: inStock === false ? 'Out of stock' : 'In stock'}
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'shades',
      title: 'Shades',
      type: 'array',
      description: 'Optional. For lip gloss and other beauty products: each shade with its name, a colour swatch and whether it is in stock. Leave empty if the product has no shades.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'productShade',
          fields: [
            defineField({
              name: 'name',
              title: 'Shade name',
              type: 'string',
              description: 'The name customers see, for example "Nude Glow".',
              validation: (rule) => rule.required().max(40).error('Add a name for this shade.'),
            }),
            defineField({
              name: 'colour',
              title: 'Colour',
              type: 'string',
              description: 'The colour of the swatch as a hex code, for example #C9A38A.',
              validation: (rule) =>
                rule
                  .required()
                  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {name: 'hex colour'})
                  .error('Enter a hex colour such as #C9A38A.'),
            }),
            defineField({
              name: 'image',
              title: 'Photo of this shade (optional)',
              type: 'imageWithAlt',
              description: 'Optional close-up photo of this shade. Used on the product page when the shade is chosen.',
            }),
            defineField({name: 'inStock', title: 'In stock', type: 'boolean', initialValue: true}),
          ],
          preview: {
            select: {title: 'name', colour: 'colour', inStock: 'inStock', media: 'image'},
            prepare({title, colour, inStock, media}) {
              return {
                title,
                subtitle: [colour, inStock === false ? 'Out of stock' : 'In stock'].filter(Boolean).join(' - '),
                media,
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      description: 'Lower numbers appear first.',
      initialValue: 0,
      validation: (rule) => rule.required().min(0).error('Sort order must be 0 or more.'),
    }),
  ],
  orderings: [
    {
      title: 'Sort order',
      name: 'sortOrderAsc',
      by: [
        {field: 'sortOrder', direction: 'asc'},
        {field: 'name', direction: 'asc'},
      ],
    },
    {
      title: 'Featured first',
      name: 'featuredDesc',
      by: [
        {field: 'featured', direction: 'desc'},
        {field: 'sortOrder', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      categoryTitle: 'category.title',
      price: 'price',
      onSale: 'onSale',
      salePrice: 'salePrice',
      media: 'mainImage',
    },
    prepare({title, categoryTitle, price, onSale, salePrice, media}) {
      const regularPrice = typeof price === 'number' ? `GHS ${price.toFixed(2)}` : 'No price set'
      const salePriceLabel =
        onSale && typeof salePrice === 'number' ? `Sale GHS ${salePrice.toFixed(2)}` : ''

      return {
        title,
        subtitle: [categoryTitle, regularPrice, salePriceLabel, onSale ? 'On sale' : '']
          .filter(Boolean)
          .join(' - '),
        media,
      }
    },
  },
})

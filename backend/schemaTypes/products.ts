import {defineType, defineField} from 'sanity'
import {PackageIcon} from '@sanity/icons'

export const products = defineType({
  name: 'products',
  title: 'Products',
  type: 'document',
  icon: PackageIcon,
  preview: {
    select: {
      title: 'title',
      media: 'image',
      id: '_id',
    },
    prepare({title, media, id}) {
      return {
        title,
        subtitle: id,
        media,
      }
    },
  },
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'size',
      title: 'Size',
      type: 'reference',
      to: [{type: 'sizes'}],
    }),
    defineField({
      name: 'colors',
      title: 'Colors',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'colors'}]}],
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'categories'}]}],
    }),
  ],
})

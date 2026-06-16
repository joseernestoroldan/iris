import {defineType, defineField} from 'sanity'
import {TextIcon} from '@sanity/icons'

export const sizes = defineType({
  name: 'sizes',
  title: 'Sizes',
  type: 'document',
  icon: TextIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Size Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'abbreviation',
      title: 'Size Abbreviation',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
})

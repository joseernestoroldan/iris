import {defineType, defineField} from 'sanity'
import {ComponentIcon} from '@sanity/icons'

export const colors = defineType({
  name: 'colors',
  title: 'Colors',
  type: 'document',
  icon: ComponentIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'color',
      title: 'Color',
      type: 'color',
    }),
  ],
})

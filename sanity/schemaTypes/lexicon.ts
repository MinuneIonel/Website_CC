import { defineField, defineType } from 'sanity'

export const lexicon = defineType({
    name: 'lexicon',
    title: 'Lexicon Entry',
    type: 'document',
    fields: [
        defineField({
            name: 'term',
            title: 'Term',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'term',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'definition',
            title: 'Short Definition',
            type: 'text',
            rows: 3,
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'elaboration',
            title: 'Elaboration',
            type: 'array',
            of: [{ type: 'block' }],
        }),
        defineField({
            name: 'relatedEvents',
            title: 'Related Events',
            type: 'array',
            of: [{ type: 'reference', to: { type: 'event' } }],
        }),
    ],
})

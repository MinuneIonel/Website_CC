import { defineField, defineType } from 'sanity'

export const member = defineType({
    name: 'member',
    title: 'Member',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'name',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'role',
            title: 'Role',
            type: 'string',
            description: 'e.g. Head of Propaganda, Poet, Light Engineer',
        }),
        defineField({
            name: 'bio',
            title: 'Bio',
            type: 'text',
            rows: 4,
        }),
        defineField({
            name: 'portrait',
            title: 'Portrait',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'department',
            title: 'Department',
            type: 'reference',
            to: { type: 'department' },
        }),
        defineField({
            name: 'socials',
            title: 'Social Links',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'platform', type: 'string', title: 'Platform' },
                        { name: 'url', type: 'url', title: 'URL' },
                    ],
                },
            ],
        }),
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'role',
            media: 'portrait',
        },
    },
})

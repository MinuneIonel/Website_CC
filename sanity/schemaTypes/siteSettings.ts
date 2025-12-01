import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',
    fields: [
        defineField({
            name: 'siteTitle',
            title: 'Site Title',
            type: 'string',
            initialValue: 'Controverse Conspirații',
        }),
        defineField({
            name: 'mainNav',
            title: 'Main Navigation Labels',
            type: 'object',
            fields: [
                defineField({ name: 'about', title: 'About Label', type: 'string', initialValue: 'About' }),
                defineField({ name: 'events', title: 'Events Label', type: 'string', initialValue: 'Events' }),
                defineField({ name: 'members', title: 'Members Label', type: 'string', initialValue: 'Members' }),
                defineField({ name: 'lexicon', title: 'Lexicon Label', type: 'string', initialValue: 'Lexicon' }),
                defineField({ name: 'contact', title: 'Contact Label', type: 'string', initialValue: 'Contact' }),
            ],
        }),
        defineField({
            name: 'homePage',
            title: 'Home Page Labels',
            type: 'object',
            fields: [
                defineField({ name: 'heroTitle', title: 'Hero Title', type: 'string', initialValue: 'CONTROVERSE CONSPIRAȚII' }),
                defineField({ name: 'heroSubtitle', title: 'Hero Subtitle', type: 'text', initialValue: 'Colectiv interdisciplinar. Oscilăm între ironie și sinceritate.' }),
                defineField({ name: 'nextOperationLabel', title: 'Next Operation Label', type: 'string', initialValue: 'Următoarea Operațiune' }),
                defineField({ name: 'archiveLabel', title: 'Archive Label', type: 'string', initialValue: 'Arhivă' }),
            ],
        }),
        defineField({
            name: 'footer',
            title: 'Footer Text',
            type: 'string',
            initialValue: '© 2025 Controverse Conspirații. Toate drepturile rezervate (sau nu).',
        }),
    ],
})

import { type SchemaTypeDefinition } from 'sanity'
import { event } from './event'
import { member } from './member'
import { lexicon } from './lexicon'
import { department } from './department'
import { siteSettings } from './siteSettings'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [event, member, lexicon, department, siteSettings],
}

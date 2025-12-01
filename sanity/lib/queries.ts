import { groq } from "next-sanity";

export const NEXT_EVENT_QUERY = groq`*[_type == "event" && date > now()] | order(date asc)[0] {
  title,
  "slug": slug.current,
  date,
  location,
  type,
  "imageUrl": poster.asset->url,
  description
}`;

export const ALL_EVENTS_QUERY = groq`*[_type == "event"] | order(date desc) {
  title,
  "slug": slug.current,
  date,
  location,
  type,
  "imageUrl": poster.asset->url
}`;

export const EVENT_BY_SLUG_QUERY = groq`*[_type == "event" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  date,
  location,
  type,
  "imageUrl": poster.asset->url,
  description,
  lineup[]->{
    name,
    "slug": slug.current,
    role
  },
  gallery[] {
    "url": asset->url
  }
}`;

export const ALL_MEMBERS_QUERY = groq`*[_type == "member"] | order(name asc) {
  name,
  "slug": slug.current,
  role,
  "imageUrl": portrait.asset->url
}`;

export const MEMBER_BY_SLUG_QUERY = groq`*[_type == "member" && slug.current == $slug][0] {
  name,
  "slug": slug.current,
  role,
  bio,
  "imageUrl": portrait.asset->url,
  "department": department->name,
  socials
}`;

export const ALL_LEXICON_QUERY = groq`*[_type == "lexicon"] | order(term asc) {
  term,
  "slug": slug.current,
  definition,
  elaboration
}`;

export const SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]`;

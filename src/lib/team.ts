// The members who lead AFG, in one language, in order. Used by their own
// pages (/team/<name>) and by the links to them.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export interface Member {
  /** Their address: 01-justin-lo.md is /team/justin-lo. */
  slug: string;
  name: string;
  /** The name without the surname, for "About Ka Hei". */
  first: string;
  role: string;
  area?: string;
  intro?: string;
  photo?: string;
  school?: string;
  classOf?: number;
  /** The bio as paragraphs, in Chinese; in English it is the entry's body. */
  bio?: string[];
  entry: CollectionEntry<'team'>;
}

/** "01-justin-lo" → "justin-lo" */
export const memberSlug = (id: string) => id.replace(/^\d+-/, '');

export async function getMembers(lang: Lang): Promise<Member[]> {
  return (await getCollection('team'))
    .filter((m) => !m.data.draft)
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => {
      const d = entry.data;
      const pick = <T>(en: T, zh: T | undefined, hans: T | undefined): T =>
        (lang === 'zh' ? zh : lang === 'hans' ? hans : en) ?? en;
      return {
        slug: memberSlug(entry.id),
        name: d.name,
        first: d.name.split(' ').slice(0, -1).join(' ') || d.name,
        role: pick(d.role, d.role_zh, d.role_hans),
        area: pick(d.area, d.area_zh, d.area_hans),
        intro: pick(d.intro, d.intro_zh, d.intro_hans),
        photo: d.photo,
        school: pick(d.school, d.school_zh, d.school_hans),
        classOf: d.class_of,
        bio: pick(undefined, d.bio_zh, d.bio_hans),
        entry,
      };
    });
}

import { getCollection } from 'astro:content';
import { resume } from '../config';
import { t, type Lang } from '../i18n';

/**
 * The home page's sections, in order, for the section navigation (vertical rail on
 * wide screens, horizontal bar on narrow ones). Conditions mirror Resume.astro so a
 * link is never shown for a section that isn't rendered.
 */
export async function getHomeSections(lang: Lang) {
  const r = resume[lang];
  const projects = await getCollection(lang === 'ko' ? 'projectsKo' : 'projects');
  const hasWork = projects.some((p) => !p.data.draft && p.data.featured);
  const hasPosts = (await getCollection('blog')).some((p) => !p.data.draft);

  return [
    { id: 'about', label: t(lang, 'section.about') },
    hasWork && { id: 'work', label: t(lang, 'section.selected') },
    { id: 'experience', label: t(lang, 'section.experience') },
    r.now?.length && { id: 'now', label: t(lang, 'section.now') },
    hasPosts && { id: 'writing', label: t(lang, 'section.writing') },
    { id: 'skills', label: t(lang, 'section.skills') },
    { id: 'credentials', label: t(lang, 'section.credentials') },
    { id: 'recognition', label: t(lang, 'rail.recognition') },
    { id: 'education', label: t(lang, 'section.education') },
    { id: 'contact', label: t(lang, 'rail.contact') },
  ].filter(Boolean) as { id: string; label: string }[];
}

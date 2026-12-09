import { SUBJECTS_DATA } from './subjects.js'

/* One slug rule for both sites, so /jamb-past-questions/:slug on www and
   /syllabus/:subject on the app always point at the same subject. */
export const subjectSlug = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/* Finds a practice subject from its URL slug. The novel (LEKKI001) is not a subject page. */
export const findSubjectBySlug = (slug) =>
  SUBJECTS_DATA.find((s) => s.id !== 'LEKKI001' && subjectSlug(s.name) === slug) ?? null

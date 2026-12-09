import { mathematics } from './mathematics'

/* Subjects that have a full syllabus page, keyed by the subject slug used in /syllabus/:subject.
   To add one, create its data file in this folder (same shape as mathematics.js) and list it here.
   Subjects not listed fall back to the PDF viewer on the syllabus page (see PDF_SYLLABUS in @cbtpro/data). */
const SYLLABI = { mathematics }

export const getSyllabus = (slug) => SYLLABI[slug] ?? null

/* The official PDF for a subject, e.g. CRK -> /syllabus/Crk.pdf */
export const syllabusPdfUrl = (subject) => {
  const name = subject.name
  return `/syllabus/${name.charAt(0).toUpperCase()}${name.slice(1).toLowerCase()}.pdf`
}

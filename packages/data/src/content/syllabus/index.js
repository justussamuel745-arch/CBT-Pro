import { SUBJECTS_DATA } from '../../subjects/subjects.js'
import { formatName } from '../../subjects/formatName.js'
import { subjectSlug, findSubjectBySlug } from '../../subjects/subjectSlug.js'
import { hasPdfSyllabus } from '../../subjects/syllabusAvailability.js'
import { mathematics } from './mathematics.js'
import { physics } from './physics.js'
import { biology } from './biology.js'
import { geography } from './geography.js'
import { chemistry } from './chemistry.js'
import { accounting } from './accounting.js'
import { economics } from './economics.js'
import { english } from './english.js'
import { government } from './government.js'
import { history } from './history.js'
import { commerce } from './commerce.js'

/* Syllabus data for /syllabus/:subject on both sites.
   Import it from '@cbtpro/data/syllabus' (not the main entry), so it only loads where it is used.
   Subjects with a data file get the full syllabus page. Subjects with only the official PDF
   (see PDF_SYLLABUS) link to the PDF. To add a subject, create its data file (same shape as
   mathematics.js) and list it in SYLLABI. */
const SYLLABI = { mathematics, physics, biology, geography, chemistry, accounting, economics, english, government, history, commerce }

export const getSyllabus = (slug) => SYLLABI[slug] ?? null

/* The official PDF for a subject, in the app's /public/syllabus folder. CRK -> /syllabus/Crk.pdf */
export const syllabusPdfPath = (subject) => {
  const name = subject.name
  return `/syllabus/${name.charAt(0).toUpperCase()}${name.slice(1).toLowerCase()}.pdf`
}

// subjects.js stores the icon as an <img> HTML string; pull out the src
const iconSrc = (html) => (typeof html === 'string' ? html.match(/src="([^"]+)"/)?.[1] : null) ?? null

/* What a syllabus page should show for a slug:
   { kind: 'full', syllabus } | { kind: 'pdf', name, pdfPath } | { kind: 'soon', name } | { kind: 'missing' } */
export function resolveSyllabus(slug) {
  const syllabus = getSyllabus(slug)
  if (syllabus) return { kind: 'full', slug, syllabus }

  const subject = findSubjectBySlug(slug)
  if (!subject) return { kind: 'missing' }

  const name = formatName(subject.name)
  if (hasPdfSyllabus(subject)) return { kind: 'pdf', slug, name, pdfPath: syllabusPdfPath(subject) }
  return { kind: 'soon', slug, name }
}

/* Subjects shown on the /syllabus list page */
export function getSyllabusSubjects() {
  return SUBJECTS_DATA
    .filter((s) => s.id !== 'LEKKI001' && (hasPdfSyllabus(s) || getSyllabus(subjectSlug(s.name))))
    .map((s) => {
      const slug = subjectSlug(s.name)
      return {
        slug,
        title: formatName(s.name),
        icon: iconSrc(s.icon),
        full: Boolean(getSyllabus(slug)),
      }
    })
}

/* Page title and description, so both sites use the same wording */
export const syllabusMeta = (syllabus) => ({
  title: `JAMB ${syllabus.subject} Syllabus`,
  description: `The official JAMB UTME ${syllabus.subject} syllabus, topic by topic: what each topic covers, what you should be able to do, and the recommended texts.`,
})

export const syllabusListMeta = {
  title: 'JAMB Syllabus',
  description: 'Browse the JAMB UTME syllabus for each subject, with the topics and objectives you can be tested on.',
}

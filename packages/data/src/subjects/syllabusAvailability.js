/* Subjects that have an official syllabus PDF (stored in the app's /public/syllabus folder,
   one file per subject, e.g. Mathematics.pdf). Shared so the public site can show a syllabus
   link only for subjects that have one, and the app can open the right page. */
export const PDF_SYLLABUS = [
  'biology', 'chemistry', 'crk', 'economics', 'english', 'geography', 'government', 'mathematics', 'physics',
  'accounting', 'commerce', 'history'
]

export const hasPdfSyllabus = (subject) => PDF_SYLLABUS.includes(subject.name.toLowerCase())

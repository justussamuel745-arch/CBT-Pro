import { SUBJECTS_DATA, appUrl, hasPdfSyllabus } from '@cbtpro/data'
import { SUBJECT_LIST, subjectSlug } from '@/lib/data/pastQuestionsContent'
import { GUEST_PATH } from '@/lib/config/publicLinks'
import { SUBJECT_CONTENT, buildFallbackContent } from '../data/subjectContent'
import { SUBJECT_GUIDES } from '../data/subjectGuides'

/* ---------- Clean URLs (single place to change them later) ---------- */

export const subjectPath = (slug) => `${GUEST_PATH}/${slug}`
export const subjectTopicPath = (slug, topicSlug) => `${subjectPath(slug)}/topic/${topicSlug}`
export const subjectYearPath = (slug, year) => `${subjectPath(slug)}/year/${year}`
export const sharedQuestionPath = (questionId, slug) =>
  `/shared-question/${encodeURIComponent(String(questionId))}/${encodeURIComponent(slug)}`

// Plain-text meta description from a question (strips HTML tags, trims to ~155 chars)
export const buildQuestionDescription = (question, subjectName) => {
  const text = String(question?.question ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const prefix = `${subjectName} JAMB past question${question?.year ? ` (${question.year})` : ''}: `
  const room = 155 - prefix.length
  const body = text.length > room ? `${text.slice(0, room - 1).trimEnd()}…` : text
  return body ? prefix + body : `${prefix}practise it with answers and explanations on CBT Pro.`
}

// Icons for the tips lists on the subject, topic and year pages
export const TIP_ICONS = ['fa-bullseye', 'fa-lightbulb', 'fa-stopwatch', 'fa-clock-rotate-left']

/* ---------- Topic grouping ---------- */

const TOPIC_SEPARATOR = ' - '

// "Number Bases - Modulo arithmetic" -> group "Number Bases", label "Modulo arithmetic".
// Topics without a separator (e.g. Physics) go into a group with a null title.
export function groupTopics(topics) {
  const groups = []
  const byTitle = new Map()

  for (const value of topics) {
    const i = value.indexOf(TOPIC_SEPARATOR)
    const title = i === -1 ? null : value.slice(0, i)
    const label = i === -1 ? value : value.slice(i + TOPIC_SEPARATOR.length)

    let group = byTitle.get(title)
    if (!group) {
      group = { title, topics: [] }
      byTitle.set(title, group)
      groups.push(group)
    }
    group.topics.push({ value, label, slug: subjectSlug(value) })
  }
  return groups
}

/* ---------- Generated copy (always matches your real data) ---------- */

export const buildFreeAccessFaq = (name) => ({
  q: `Can I practice ${name} past questions for free?`,
  a: 'Yes. You can read and answer these questions without an account. Create a free account to save your progress and use the CBT simulator.',
})

function buildFaqs({ name, slug, total, topicCount, firstYear, lastYear }) {
  const isEnglish = slug === 'english'
  return [
    {
      q: `How many ${name} questions are in the JAMB UTME?`,
      a: isEnglish
        ? 'Use of English has 60 questions. Each of the other three subjects has 40, making 180 questions in 2 hours.'
        : `${name} has 40 questions in the UTME. Use of English has 60 and you write four subjects in total, making 180 questions in 2 hours.`,
    },
    {
      q: `Does CBT Pro have ${name} past questions with answers?`,
      a: `Yes. CBT Pro has ${total.toLocaleString()} ${name} questions from ${firstYear} to ${lastYear}, and questions come with answers and explanations.`,
    },
    {
      q: `Can I practice ${name} by topic or by year?`,
      a: `Yes. This page links to all ${topicCount} ${name} topics and to every year from ${firstYear} to ${lastYear}, and the setup form above lets you combine them.`,
    },
    {
      q: `Is ${name} compulsory in JAMB?`,
      a: isEnglish
        ? 'Yes. Use of English is compulsory for every UTME candidate.'
        : 'No. Use of English is compulsory, but the other three subjects depend on your course. Check the admission requirements of your chosen course.',
    },
    buildFreeAccessFaq(name),
  ]
}

/* ---------- Study guide and syllabus links ---------- */

// The syllabus page lives on the app (open to everyone): app.cbtpro.site/syllabus/:subject
export const syllabusUrl = (slug) => appUrl(`/syllabus/${slug}`)

// Study notes for the novel, also on the app
export const NOVEL_URL = appUrl('/novel/the-lekki-headmaster')

// Turns the placeholders in subjectGuides.js (SYLLABUS, NOVEL, TOPICS) into real links
function resolveGuideLink(resource, slug) {
  switch (resource.href) {
    case 'SYLLABUS': return { label: resource.label, to: syllabusUrl(slug) }
    case 'NOVEL': return { label: resource.label, to: NOVEL_URL }
    case 'TOPICS': return { label: resource.label, to: '#topics' }
    default: return { label: resource.label, to: resource.href }
  }
}

function buildGuide(slug, hasSyllabus) {
  const guide = SUBJECT_GUIDES[slug]
  if (!guide) return { sections: [], links: [] }

  const links = guide.resources
    // a syllabus link is only shown for subjects that have a syllabus page
    .filter((resource) => resource.href !== 'SYLLABUS' || hasSyllabus)
    .map((resource) => resolveGuideLink(resource, slug))
  return { sections: guide.sections, links }
}

/* ---------- Public API ---------- */

export function getSubjectPage(slug) {
  const item = SUBJECT_LIST.find((s) => s.slug === slug)
  if (!item) return null

  const raw = SUBJECTS_DATA.find((s) => s.id === item.id)
  const topics = raw.topics ?? []
  const years = raw.years ?? []
  const sortedYears = [...years].sort((a, b) => Number(b) - Number(a))
  const firstYear = sortedYears.length ? String(sortedYears[sortedYears.length - 1]) : ''
  const lastYear = sortedYears.length ? String(sortedYears[0]) : ''
  const content = SUBJECT_CONTENT[slug] ?? buildFallbackContent(item.name)
  const hasSyllabus = hasPdfSyllabus(raw)

  const subject = {
    ...item,
    rawName: raw.name, // the name the study flow expects (e.g. "English")
    topics,
    years,
    topicOptions: topics.map((t) => ({ value: t, label: t })),
    yearOptions: sortedYears.map((y) => ({ value: y, label: String(y) })),
    topicGroups: groupTopics(topics),
    topicCount: topics.length,
    firstYear,
    lastYear,
  }

  const dataParagraph = `CBT Pro has ${subject.total.toLocaleString()} ${subject.name} past questions${
    firstYear ? ` from ${firstYear} to ${lastYear}` : ''
  }, organized across ${subject.topicCount} topics. Every question comes with an answer and an explanation, so you learn the reasoning as well as the result.`

  return {
    ...subject,
    intro: [...content.intro, dataParagraph],
    tests: content.tests,
    tips: content.tips,
    samples: content.samples,
    guide: buildGuide(slug, hasSyllabus),
    syllabusUrl: hasSyllabus ? syllabusUrl(slug) : null,
    faqs: buildFaqs(subject),
  }
}

/* ---------- Link lists (items for PillLinkList) ---------- */

export const getTopicLinks = (subject, topics) =>
  topics.map((t) => ({
    key: t.slug,
    to: subjectTopicPath(subject.slug, t.slug),
    label: t.label,
    title: `${subject.name}: ${t.value} past questions`,
  }))

// Years newest first. Pass `excludeYear` to leave the current year out.
export const getYearLinks = (subject, excludeYear) =>
  subject.yearOptions
    .filter((y) => y.label !== String(excludeYear))
    .map((y) => ({
      key: y.label,
      to: subjectYearPath(subject.slug, y.label),
      label: y.label,
      title: `${subject.name} ${y.label} JAMB past questions`,
    }))

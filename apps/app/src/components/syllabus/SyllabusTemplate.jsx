import { useMemo } from 'react'
import { Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { SmartLink } from '@cbtpro/ui'
import { siteUrl } from '@cbtpro/data'
import { authStore } from '@/stores/authStore'
import { PublicPageHeader } from '@/components/layouts/PublicPageHeader'
import './SyllabusTemplate.css'

/* A list with one item reads as a sentence; a longer list is shown as lettered or numbered items. */
function ItemList({ items, type }) {
  if (items.length === 1) return <p className="syl-single">{items[0]}</p>
  return (
    <ol className={`syl-list syl-list-${type}`}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ol>
  )
}

function TopicCard({ topic, number }) {
  return (
    <article className="syl-topic">
      <header className="syl-topic-head">
        <span className="syl-topic-number">{number}</span>
        <div>
          <h3>{topic.title}</h3>
          {topic.note && <p className="syl-topic-note">{topic.note}</p>}
        </div>
      </header>

      <div className="syl-topic-body">
        <div className="syl-col">
          <h4>Topics and contents</h4>
          <ItemList items={topic.contents} type="alpha" />
        </div>
        <div className="syl-col">
          <h4>Candidates should be able to:</h4>
          <ItemList items={topic.objectives} type="roman" />
        </div>
      </div>
    </article>
  )
}

/* Renders one subject's syllabus from data (see lib/data/syllabus/mathematics.js for the shape). */
export function SyllabusTemplate({ syllabus }) {
  const token = authStore((state) => state.token)
  const { subject, slug, pdfUrl, generalObjectives, sections, recommendedTexts } = syllabus

  const totals = useMemo(() => {
    const topics = sections.reduce((sum, s) => sum + s.topics.length, 0)
    const objectives = sections.reduce(
      (sum, s) => sum + s.topics.reduce((n, t) => n + t.objectives.length, 0),
      0,
    )
    return { sections: sections.length, topics, objectives }
  }, [sections])

  const title = `JAMB ${subject} Syllabus`
  const description = `The official JAMB UTME ${subject} syllabus: ${totals.sections} sections and ${totals.topics} topics, with the contents and objectives of each topic and the recommended texts.`

  return (
    <>
      <Helmet>
        <title>{`${title} | CBT Pro`}</title>
        <meta name="description" content={description} />
      </Helmet>

      <PublicPageHeader />

      <header className="page-header syl-header">
        <div className="container">
          <div className="breadcrumb">
            <SmartLink to={token ? '/' : siteUrl('/')}>Home</SmartLink> / <Link to="/syllabus">Syllabus</Link> / {subject}
          </div>
          <h1>{title}</h1>
          <p className="syl-lead">
            Every topic JAMB can test you on in {subject}, with what you need to know and what you
            should be able to do.
          </p>

          <ul className="syl-stats" aria-label="Syllabus summary">
            <li><strong>{totals.sections}</strong> sections</li>
            <li><strong>{totals.topics}</strong> topics</li>
            <li><strong>{totals.objectives}</strong> objectives</li>
          </ul>

          <div className="syl-actions">
            <SmartLink to={siteUrl(`/jamb-past-questions/${slug}`)} className="btn btn-primary">
              Practise {subject} questions
            </SmartLink>
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <i className="fa-solid fa-file-pdf" aria-hidden="true"></i> Open official PDF
            </a>
          </div>
        </div>
      </header>

      <main className="container syl-main">
        <section className="syl-card" aria-labelledby="syl-objectives">
          <h2 id="syl-objectives">General objectives</h2>
          <p>{generalObjectives.intro}</p>
          <ol className="syl-list syl-list-aims">
            {generalObjectives.aims.map((aim) => <li key={aim}>{aim}</li>)}
          </ol>
          <p className="syl-parts-label">The syllabus has {sections.length} sections. Jump to one:</p>
          <ul className="syl-chips">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span>{section.numeral}</span> {section.title}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {sections.map((section) => (
          <section key={section.id} id={section.id} className="syl-section" aria-labelledby={`${section.id}-title`}>
            <h2 id={`${section.id}-title`} className="syl-section-title">
              <span className="syl-section-numeral">Section {section.numeral}</span>
              {section.title}
            </h2>
            <div className="syl-topics">
              {section.topics.map((topic, i) => (
                <TopicCard key={topic.title} topic={topic} number={i + 1} />
              ))}
            </div>
          </section>
        ))}

        {recommendedTexts?.length > 0 && (
          <section className="syl-card" aria-labelledby="syl-texts">
            <h2 id="syl-texts">Recommended texts</h2>
            <ul className="syl-texts">
              {recommendedTexts.map((text) => <li key={text}>{text}</li>)}
            </ul>
          </section>
        )}

        <p className="syl-source">
          Based on the official JAMB UTME {subject} syllabus. Always confirm the current syllabus on
          the official JAMB website before you start your revision.
        </p>
      </main>
    </>
  )
}

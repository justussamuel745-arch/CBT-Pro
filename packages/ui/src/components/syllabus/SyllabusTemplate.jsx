import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { SmartLink } from '../navigation/SmartLink'
import { useStickyOffset } from '../../hooks/useStickyOffset'
import '../content/Hero.css'
import './Syllabus.css'

const matches = (topic, needle) =>
  [topic.title, ...topic.contents, ...topic.objectives].some((text) => text.toLowerCase().includes(needle))

/* A list with one item reads as a sentence. A longer list gets lettered (a, b, c) or roman (i, ii, iii) markers. */
function MarkedList({ items, type }) {
  if (items.length === 1) return <p className="syl-single">{items[0]}</p>
  return (
    <ol className={`syl-marks syl-marks-${type}`}>
      {items.map((item) => <li key={item}><span>{item}</span></li>)}
    </ol>
  )
}

function TopicCard({ topic, sectionId }) {
  return (
    <article className="syl-topic" id={`${sectionId}-${topic.number}`}>
      <header className="syl-topic-head">
        <span className="syl-topic-num">{topic.number}</span>
        <div className="syl-topic-title">
          <h3>{topic.title}</h3>
          {topic.note && <p>{topic.note}</p>}
        </div>
        <span className="syl-topic-count">
          {topic.contents.length} {topic.contents.length === 1 ? 'item' : 'items'}
        </span>
      </header>

      <div className="syl-topic-grid">
        <section className="syl-panel">
          <h4><i className="fa-solid fa-list" aria-hidden="true"></i> Topics and contents</h4>
          <MarkedList items={topic.contents} type="alpha" />
        </section>
        <section className="syl-panel syl-panel-goals">
          <h4><i className="fa-solid fa-bullseye" aria-hidden="true"></i> Candidates should be able to</h4>
          <MarkedList items={topic.objectives} type="roman" />
        </section>
      </div>
    </article>
  )
}

/* One subject's syllabus, rendered from data (see mathematics.js in @cbtpro/data for the shape).
   Shared by the public site and the app. The page around it (header, footer, meta tags) comes from each app.
   Props: syllabus, homeHref (breadcrumb home), practiceHref (past questions), pdfHref (official PDF). */
export function SyllabusTemplate({ syllabus, homeHref = '/', practiceHref, pdfHref }) {
  const { subject, generalObjectives, sections, recommendedTexts } = syllabus
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(sections[0]?.id)
  const navRef = useRef(null)
  const rootRef = useRef(null)
  useStickyOffset(rootRef)

  const numbered = useMemo(
    () => sections.map((section) => ({
      ...section,
      topics: section.topics.map((topic, i) => ({ ...topic, number: i + 1 })),
    })),
    [sections],
  )

  const totals = useMemo(() => ({
    sections: numbered.length,
    topics: numbered.reduce((sum, s) => sum + s.topics.length, 0),
    objectives: numbered.reduce((sum, s) => sum + s.topics.reduce((n, t) => n + t.objectives.length, 0), 0),
  }), [numbered])

  const needle = query.trim().toLowerCase()
  const visible = useMemo(
    () => numbered
      .map((section) => ({ ...section, topics: needle ? section.topics.filter((t) => matches(t, needle)) : section.topics }))
      .filter((section) => section.topics.length > 0),
    [numbered, needle],
  )
  const shown = visible.reduce((sum, s) => sum + s.topics.length, 0)

  // Highlight the section being read in the section list
  useEffect(() => {
    const targets = visible.map((section) => document.getElementById(section.id)).filter(Boolean)
    if (!targets.length || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (top) setActiveId(top.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [visible])

  // Keep the active section in view when the list scrolls sideways (phones)
  useEffect(() => {
    navRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [activeId])

  return (
    <div className="syl" ref={rootRef}>
      <header className="ui-hero">
        <div className="container">
          <div className="breadcrumb">
            <SmartLink to={homeHref}>Home</SmartLink> / <Link to="/syllabus">Syllabus</Link> / {subject}
          </div>
          <span className="ui-hero-badge">
            <i className="fa-solid fa-circle-check" aria-hidden="true"></i> Official JAMB UTME syllabus
          </span>
          <h1>JAMB {subject} Syllabus</h1>
          <p className="ui-hero-lead">
            Every topic JAMB can test you on in {subject}, with what each topic covers and what you
            should be able to do.
          </p>

          <ul className="syl-stats" aria-label="Syllabus summary">
            <li><strong>{totals.sections}</strong><span>sections</span></li>
            <li><strong>{totals.topics}</strong><span>topics</span></li>
            <li><strong>{totals.objectives}</strong><span>objectives</span></li>
          </ul>

          <div className="ui-hero-actions">
            {practiceHref && (
              <SmartLink to={practiceHref} className="ui-btn-light">
                <i className="fa-solid fa-pen-to-square" aria-hidden="true"></i> Practise {subject} questions
              </SmartLink>
            )}
            {pdfHref && (
              <a href={pdfHref} target="_blank" rel="noopener noreferrer" className="ui-btn-ghost">
                <i className="fa-solid fa-file-pdf" aria-hidden="true"></i> Official PDF
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="container syl-shell">
        <div className="syl-side">
          <label className="syl-search">
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${subject} topics`}
              aria-label={`Search ${subject} topics`}
            />
          </label>

          <nav className="syl-nav" aria-label="Sections" ref={navRef}>
            {visible.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="syl-nav-item"
                aria-current={section.id === activeId ? 'true' : undefined}
              >
                <span className="syl-nav-num">{section.numeral}</span>
                <span className="syl-nav-text">
                  {section.title}
                  <small>{section.topics.length} {section.topics.length === 1 ? 'topic' : 'topics'}</small>
                </span>
              </a>
            ))}
          </nav>
        </div>

        <main className="syl-main">
          {!needle && (
            <section className="syl-card syl-intro" aria-labelledby="syl-objectives">
              <h2 id="syl-objectives">General objectives</h2>
              <p>{generalObjectives.intro}</p>
              <ol className="syl-aims">
                {generalObjectives.aims.map((aim) => <li key={aim}><span>{aim}</span></li>)}
              </ol>
            </section>
          )}

          {needle && (
            <p className="syl-result" role="status">
              {shown > 0
                ? `Showing ${shown} of ${totals.topics} topics for “${query.trim()}”`
                : `No topics match “${query.trim()}”.`}
              {' '}
              <button type="button" onClick={() => setQuery('')}>Clear search</button>
            </p>
          )}

          {visible.map((section) => (
            <section key={section.id} id={section.id} className="syl-section" aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`} className="syl-section-title">
                <span className="syl-section-num">{section.numeral}</span>
                <span>
                  <small>Section {section.numeral}</small>
                  {section.title}
                </span>
              </h2>
              <div className="syl-topics">
                {section.topics.map((topic) => (
                  <TopicCard key={topic.title} topic={topic} sectionId={section.id} />
                ))}
              </div>
            </section>
          ))}

          {!needle && recommendedTexts?.length > 0 && (
            <section className="syl-card" aria-labelledby="syl-texts">
              <h2 id="syl-texts">Recommended texts</h2>
              <ul className="syl-texts">
                {recommendedTexts.map((text) => (
                  <li key={text}>
                    <i className="fa-solid fa-book" aria-hidden="true"></i>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {practiceHref && (
            <section className="syl-cta">
              <div>
                <h2>Ready to test yourself?</h2>
                <p>Practise {subject} past questions and see which topics need more work.</p>
              </div>
              <SmartLink to={practiceHref} className="ui-btn-light syl-cta-btn">Practise {subject}</SmartLink>
            </section>
          )}

          <p className="syl-source">
            Based on the official JAMB UTME {subject} syllabus. Always confirm the current syllabus on the
            official JAMB website before you start your revision.
          </p>
        </main>
      </div>
    </div>
  )
}

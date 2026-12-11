import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { SmartLink } from '../navigation/SmartLink'
import { useStickyOffset } from '../../hooks/useStickyOffset'
import { InlineText } from '../content/InlineText'
import '../content/Hero.css'
import './Novel.css'

/* The pages of a novel: overview, characters, then one page per chapter.
   Chapters without notes yet are listed as "Soon" and cannot be opened. */
function buildParts(novel) {
  const chapterPart = (chapter, soon = false) => ({
    id: `chapter-${chapter.number}`,
    number: chapter.number,
    label: `Chapter ${chapter.number}`,
    sub: chapter.title,
    soon,
  })

  return [
    { id: 'overview', label: 'Overview', icon: 'fa-book-open' },
    { id: 'characters', label: 'Characters', icon: 'fa-users' },
    ...novel.chapters.map((chapter) => chapterPart(chapter)),
    ...(novel.upcomingChapters ?? []).map((chapter) => chapterPart(chapter, true)),
  ]
}

const TITLES = /^(mr|mrs|miss|ms|dr|chief|alhaji|alhaja|pastor|prof|engr|barr|sir|madam|mama|papa)\.?$/i

// "Mr. Bepo Adewale (Principal)" -> "BA"
function initials(name) {
  const words = name.replace(/\(.*?\)/g, ' ').replace(/[^A-Za-z'’\s.-]/g, ' ').split(/\s+/).filter(Boolean)
  const names = words.filter((word) => !TITLES.test(word))
  return (names.length ? names : words).slice(0, 2).map((word) => word[0].toUpperCase()).join('') || '?'
}

const wordCount = (text) => text.replace(/\*/g, '').split(/\s+/).filter(Boolean).length

function readingMinutes(chapter) {
  const words = chapter.sections.reduce(
    (sum, section) => sum + section.paragraphs.reduce((n, paragraph) => n + wordCount(paragraph), 0),
    0,
  )
  return Math.max(1, Math.round(words / 200))
}

// One hue per group of characters
const HUES = [245, 190, 330, 25, 150, 280, 210, 350, 100]

const TIP_ICONS = ['fa-user-check', 'fa-link', 'fa-list-check', 'fa-pen-to-square']

function Paragraphs({ items, lead = false }) {
  return items.map((text, i) => (
    <p key={i} className={`nov-p${lead && i === 0 ? ' is-lead' : ''}`}><InlineText text={text} /></p>
  ))
}

function PageHead({ eyebrow, title, meta }) {
  return (
    <header className="nov-page-head">
      <span className="nov-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {meta && <p className="nov-meta">{meta}</p>}
    </header>
  )
}

/* ---------- Overview ---------- */
function Overview({ novel, practiceCta }) {
  return (
    <>
      <PageHead eyebrow="Overview" title="About the novel" />
      <div className="nov-prose">
        {novel.about.map((text, i) => (
          <p key={i} className={`nov-p${i === 0 ? ' is-lead' : ''}`}>{text}</p>
        ))}
      </div>

      <dl className="nov-facts">
        {novel.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="nov-h">Major themes</h3>
      <div className="nov-themes">
        {novel.themes.map((theme, i) => (
          <article key={theme.title} className="nov-theme">
            <span className="nov-theme-num">{i + 1}</span>
            <div>
              <h4>{theme.title}</h4>
              <p>{theme.text}</p>
            </div>
          </article>
        ))}
      </div>

      <h3 className="nov-h">How to study this novel</h3>
      <div className="nov-tips">
        {novel.studyTips.map((tip, i) => (
          <article key={tip.title} className="nov-tip">
            <span><i className={`fa-solid ${TIP_ICONS[i % TIP_ICONS.length]}`} aria-hidden="true"></i></span>
            <h4>{tip.title}</h4>
            <p>{tip.desc}</p>
          </article>
        ))}
      </div>

      {practiceCta && (
        <section className="nov-cta">
          <div>
            <h3>Done reading?</h3>
            <p>Test what you remember with practice questions on {novel.title}.</p>
          </div>
          <SmartLink to={practiceCta.to} className="ui-btn-light">{practiceCta.label}</SmartLink>
        </section>
      )}
    </>
  )
}

/* ---------- Characters ---------- */
function Characters({ characters }) {
  return (
    <>
      <PageHead eyebrow="Character guide" title="Characters and their roles" />
      <p className="nov-p is-lead nov-prose"><InlineText text={characters.intro} /></p>

      {characters.groups.map((group, groupIndex) => (
        <section
          key={group.title}
          className="nov-group"
          style={{ '--hue': HUES[groupIndex % HUES.length] }}
        >
          <h3 className="nov-group-title">
            {group.title}
            <span>{group.characters.length}</span>
          </h3>
          <div className="nov-chars">
            {group.characters.map((character) => (
              <article
                key={character.name}
                className={`nov-char${character.paragraphs.length > 1 ? ' is-wide' : ''}`}
              >
                <span className="nov-avatar" aria-hidden="true">{initials(character.name)}</span>
                <div className="nov-char-body">
                  <h4>{character.name}</h4>
                  <Paragraphs items={character.paragraphs} />
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {characters.symbols.length > 0 && (
        <section className="nov-group">
          <h3 className="nov-group-title">Characters as symbols</h3>
          <ul className="nov-symbols">
            {characters.symbols.map((symbol) => (
              <li key={symbol.name}>
                <strong>{symbol.name}</strong>
                <span>{symbol.role}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {characters.finalNote && (
        <aside className="nov-note">
          <h3><i className="fa-solid fa-feather-pointed" aria-hidden="true"></i> {characters.finalNote.title}</h3>
          <Paragraphs items={characters.finalNote.paragraphs} />
        </aside>
      )}
    </>
  )
}

/* ---------- One chapter ---------- */
function Chapter({ chapter }) {
  return (
    <>
      <PageHead
        eyebrow={`Chapter ${chapter.number}`}
        title={chapter.title}
        meta={<><i className="fa-regular fa-clock" aria-hidden="true"></i> {readingMinutes(chapter)} min read</>}
      />

      <div className="nov-prose">
        {chapter.sections.map((section, i) => (
          <section key={section.heading ?? `section-${i}`} className="nov-section">
            {section.heading && <h3>{section.heading}</h3>}
            <Paragraphs items={section.paragraphs} lead={i === 0} />
          </section>
        ))}
      </div>

      {chapter.takeaways.length > 0 && (
        <aside className="nov-takeaways">
          <h3><i className="fa-solid fa-lightbulb" aria-hidden="true"></i> Key takeaways</h3>
          <ul>
            {chapter.takeaways.map((item, i) => (
              <li key={i}><InlineText text={item} /></li>
            ))}
          </ul>
        </aside>
      )}
    </>
  )
}

/* Renders one novel from data (see lekkiHeadmaster.js in @cbtpro/data for the shape).
   Shared by the public site and the app. The page around it (header, footer, meta tags) comes from each app.
   Props: novel, homeHref (breadcrumb home), practiceCta ({ to, label }, the practice button).
   The open page is kept in the address (#characters, #chapter-3), so every page can be shared. */
export function NovelTemplate({ novel, homeHref = '/', practiceCta }) {
  const { hash } = useLocation()
  const [listOpen, setListOpen] = useState(false)
  const contentRef = useRef(null)
  const previousId = useRef(null)
  const rootRef = useRef(null)
  useStickyOffset(rootRef)

  const parts = useMemo(() => buildParts(novel), [novel])
  const openable = useMemo(() => parts.filter((part) => !part.soon), [parts])

  const activeId = openable.find((part) => `#${part.id}` === hash)?.id ?? 'overview'
  const activeIndex = openable.findIndex((part) => part.id === activeId)
  const active = openable[activeIndex]
  const previous = openable[activeIndex - 1]
  const next = openable[activeIndex + 1]
  const chapter = novel.chapters.find((item) => `chapter-${item.number}` === activeId)
  const totalChapters = novel.chapters.length + (novel.upcomingChapters?.length ?? 0)

  // Bring the top of the new page into view when the reader moves to another page
  // (or opens the page straight on a chapter link). Not on a plain first visit.
  useEffect(() => {
    const before = previousId.current
    previousId.current = activeId
    const moved = before !== null && before !== activeId
    const openedOnPart = before === null && Boolean(hash)
    if (moved || openedOnPart) contentRef.current?.scrollIntoView({ block: 'start' })
  }, [activeId, hash])

  return (
    <div className="nov" ref={rootRef}>
      <header className="ui-hero nov-hero">
        <i className="fa-solid fa-book-open nov-hero-icon" aria-hidden="true"></i>
        <div className="container">
          <div className="breadcrumb">
            <SmartLink to={homeHref}>Home</SmartLink> / Novel notes
          </div>
          <span className="ui-hero-badge">
            <i className="fa-solid fa-book" aria-hidden="true"></i> Study notes
          </span>
          <h1>{novel.title}</h1>
          <p className="nov-hero-author">by {novel.author}</p>
          <p className="ui-hero-lead">{novel.tagline}</p>
          <div className="ui-hero-actions">
            <Link to="#characters" className="ui-btn-light">
              <i className="fa-solid fa-users" aria-hidden="true"></i> Meet the characters
            </Link>
            <Link to="#chapter-1" className="ui-btn-ghost">
              <i className="fa-solid fa-play" aria-hidden="true"></i> Start with Chapter 1
            </Link>
          </div>
        </div>
      </header>

      <div className="container nov-shell">
        <div className="nov-nav" onKeyDown={(event) => event.key === 'Escape' && setListOpen(false)}>
          <button
            type="button"
            className="nov-toggle"
            aria-expanded={listOpen}
            aria-controls="nov-contents"
            onClick={() => setListOpen((open) => !open)}
          >
            <span>
              <small>Now reading</small>
              <strong>{active.label}{active.sub ? `: ${active.sub}` : ''}</strong>
            </span>
            <i className={`fa-solid fa-chevron-${listOpen ? 'up' : 'down'}`} aria-hidden="true"></i>
          </button>

          <nav id="nov-contents" className={`nov-contents${listOpen ? ' is-open' : ''}`} aria-label="Contents">
            <p className="nov-contents-title">
              Contents
              <span>{novel.chapters.length} of {totalChapters} chapters</span>
            </p>
            {parts.map((part) => {
              const badge = part.number ?? <i className={`fa-solid ${part.icon}`} aria-hidden="true"></i>
              return part.soon ? (
                <span key={part.id} className="nov-item is-soon">
                  <span className="nov-item-badge">{badge}</span>
                  <span className="nov-item-text">{part.label}<small>{part.sub}</small></span>
                  <em>Soon</em>
                </span>
              ) : (
                <Link
                  key={part.id}
                  to={`#${part.id}`}
                  className="nov-item"
                  aria-current={part.id === activeId ? 'page' : undefined}
                  onClick={() => setListOpen(false)}
                >
                  <span className="nov-item-badge">{badge}</span>
                  <span className="nov-item-text">{part.label}{part.sub && <small>{part.sub}</small>}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        <article className="nov-content" ref={contentRef}>
          {activeId === 'overview' && <Overview novel={novel} practiceCta={practiceCta} />}
          {activeId === 'characters' && <Characters characters={novel.characters} />}
          {chapter && <Chapter chapter={chapter} />}

          <nav className="nov-pager" aria-label="Previous and next">
            {previous ? (
              <Link to={`#${previous.id}`} className="nov-pager-card is-prev">
                <small><i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Previous</small>
                <strong>{previous.label}{previous.sub ? `: ${previous.sub}` : ''}</strong>
              </Link>
            ) : <span></span>}
            {next && (
              <Link to={`#${next.id}`} className="nov-pager-card is-next">
                <small>Next <i className="fa-solid fa-arrow-right" aria-hidden="true"></i></small>
                <strong>{next.label}{next.sub ? `: ${next.sub}` : ''}</strong>
              </Link>
            )}
          </nav>
        </article>
      </div>
    </div>
  )
}

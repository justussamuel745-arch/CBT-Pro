import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { SmartLink } from '@cbtpro/ui'
import { siteUrl } from '@cbtpro/data'
import { authStore } from '@/stores/authStore'
import { InlineText } from '@/components/common/InlineText'
import { PublicPageHeader } from '@/components/layouts/PublicPageHeader'
import './NovelTemplate.css'

/* The pages of a novel: overview, characters, then one page per chapter.
   Chapters without notes yet are listed as "Soon" and cannot be opened. */
function buildParts(novel) {
  const chapterPart = (chapter, soon = false) => ({
    id: `chapter-${chapter.number}`,
    label: `Chapter ${chapter.number}`,
    sub: chapter.title,
    soon,
  })

  return [
    { id: 'overview', label: 'Overview' },
    { id: 'characters', label: 'Characters' },
    ...novel.chapters.map((chapter) => chapterPart(chapter)),
    ...(novel.upcomingChapters ?? []).map((chapter) => chapterPart(chapter, true)),
  ]
}

function Paragraphs({ items }) {
  return items.map((text, i) => (
    <p key={i} className="nov-p"><InlineText text={text} /></p>
  ))
}

/* ---------- Overview ---------- */
function Overview({ novel }) {
  const token = authStore((state) => state.token)

  return (
    <>
      <h2>About the novel</h2>
      {novel.about.map((text, i) => <p key={i} className="nov-p">{text}</p>)}

      <dl className="nov-facts">
        {novel.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <h2>Major themes</h2>
      <div className="nov-grid">
        {novel.themes.map((theme) => (
          <article key={theme.title} className="nov-theme">
            <h3>{theme.title}</h3>
            <p>{theme.text}</p>
          </article>
        ))}
      </div>

      <h2>How to study this novel</h2>
      <ul className="nov-tips">
        {novel.studyTips.map((tip) => (
          <li key={tip.title}>
            <strong>{tip.title}.</strong> {tip.desc}
          </li>
        ))}
      </ul>

      <div className="nov-cta">
        <p>Done reading? Test what you remember with practice questions on {novel.title}.</p>
        {token ? (
          <Link to={`/study/config?id=${novel.practiceId}`} className="btn btn-primary">Practise questions</Link>
        ) : (
          <Link to="/auth" className="btn btn-primary">Sign in to practise</Link>
        )}
      </div>
    </>
  )
}

/* ---------- Characters ---------- */
function Characters({ characters }) {
  return (
    <>
      <h2>Characters and their roles</h2>
      <p className="nov-p"><InlineText text={characters.intro} /></p>

      {characters.groups.map((group) => (
        <section key={group.title} className="nov-group">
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
                <h4>{character.name}</h4>
                <Paragraphs items={character.paragraphs} />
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
          <h3>{characters.finalNote.title}</h3>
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
      <h2>
        <span className="nov-eyebrow">Chapter {chapter.number}</span>
        {chapter.title}
      </h2>

      {chapter.sections.map((section, i) => (
        <section key={section.heading ?? `section-${i}`} className="nov-section">
          {section.heading && <h3>{section.heading}</h3>}
          <Paragraphs items={section.paragraphs} />
        </section>
      ))}

      {chapter.takeaways.length > 0 && (
        <aside className="nov-takeaways">
          <h3>Key takeaways</h3>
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

/* Renders one novel from data (see lib/data/novels/lekkiHeadmaster.js for the shape).
   The open page is kept in the address (#characters, #chapter-3), so every page can be shared. */
export function NovelTemplate({ novel }) {
  const token = authStore((state) => state.token)
  const { hash } = useLocation()
  const [listOpen, setListOpen] = useState(false)
  const contentRef = useRef(null)
  const previousId = useRef(null)

  const parts = useMemo(() => buildParts(novel), [novel])
  const openable = useMemo(() => parts.filter((part) => !part.soon), [parts])

  const activeId = openable.find((part) => `#${part.id}` === hash)?.id ?? 'overview'
  const activeIndex = openable.findIndex((part) => part.id === activeId)
  const active = openable[activeIndex]
  const previous = openable[activeIndex - 1]
  const next = openable[activeIndex + 1]
  const chapter = novel.chapters.find((item) => `chapter-${item.number}` === activeId)

  // Bring the top of the new page into view when the reader moves to another page
  // (or opens the page straight on a chapter link). Not on a plain first visit.
  useEffect(() => {
    const before = previousId.current
    previousId.current = activeId
    const moved = before !== null && before !== activeId
    const openedOnPart = before === null && Boolean(hash)
    if (moved || openedOnPart) contentRef.current?.scrollIntoView({ block: 'start' })
  }, [activeId, hash])

  const title = `${novel.title} by ${novel.author}: Study Notes`

  return (
    <>
      <Helmet>
        <title>{`${title} | CBT Pro`}</title>
        <meta name="description" content={novel.metaDescription} />
      </Helmet>

      <PublicPageHeader />

      <header className="nov-hero">
        <div className="container">
          <div className="breadcrumb">
            <SmartLink to={token ? '/' : siteUrl('/')}>Home</SmartLink> / Novel notes
          </div>
          <p className="nov-hero-eyebrow">Study notes</p>
          <h1>{novel.title}</h1>
          <p className="nov-hero-author">by {novel.author}</p>
          <p className="nov-hero-tagline">{novel.tagline}</p>
          <div className="nov-hero-actions">
            <Link to="#characters" className="btn btn-hero">Meet the characters</Link>
            <Link to="#chapter-1" className="btn btn-hero">Start with Chapter 1</Link>
          </div>
        </div>
      </header>

      <main className="container nov-layout">
        <button
          type="button"
          className="nov-toggle"
          aria-expanded={listOpen}
          onClick={() => setListOpen((open) => !open)}
        >
          <span>{active.label}{active.sub ? `: ${active.sub}` : ''}</span>
          <i className={`fa-solid fa-chevron-${listOpen ? 'up' : 'down'}`} aria-hidden="true"></i>
        </button>

        <nav className={`nov-contents${listOpen ? ' is-open' : ''}`} aria-label="Contents">
          <p className="nov-contents-title">Contents</p>
          {parts.map((part) =>
            part.soon ? (
              <span key={part.id} className="nov-item is-soon">
                <span>
                  {part.label}
                  <small>{part.sub}</small>
                </span>
                <em>Soon</em>
              </span>
            ) : (
              <Link
                key={part.id}
                to={`#${part.id}`}
                className={`nov-item${part.id === activeId ? ' is-active' : ''}`}
                aria-current={part.id === activeId ? 'page' : undefined}
                onClick={() => setListOpen(false)}
              >
                <span>
                  {part.label}
                  {part.sub && <small>{part.sub}</small>}
                </span>
              </Link>
            )
          )}
        </nav>

        <article className="nov-content" ref={contentRef}>
          {activeId === 'overview' && <Overview novel={novel} />}
          {activeId === 'characters' && <Characters characters={novel.characters} />}
          {chapter && <Chapter chapter={chapter} />}

          <div className="nov-pager">
            {previous ? (
              <Link to={`#${previous.id}`} className="btn btn-outline">
                <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> {previous.label}
              </Link>
            ) : <span></span>}
            {next && (
              <Link to={`#${next.id}`} className="btn btn-primary">
                {next.label} <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            )}
          </div>
        </article>
      </main>
    </>
  )
}

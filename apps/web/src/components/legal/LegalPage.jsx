import { Link, useLocation } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { PublicNav } from '@/components/layouts/PublicNav'
import { Footer } from '@/components/layouts/Footer'
import { SITE_URL, LEGAL_LINKS } from '@cbtpro/data'
import { SUPPORT_EMAIL } from '@lib/config/contactInfo';
import './LegalPage.css'

/* One block of page content. Types: p (default), h3, ul, email, link. */
function Block({ block }) {
  switch (block.type) {
    case 'h3':
      return <h3>{block.text}</h3>
    case 'ul':
      return (
        <ul>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )
    case 'email':
      return (
        <p>
          {block.text} <a href={`mailto:${SUPPORT_EMAIL}`}>suppport@cbtpro.site</a>.
        </p>
      )
    case 'link':
      return (
        <p>
          {block.text}{' '}
          {block.to
            ? <Link to={block.to}>{block.label}</Link>
            : <a href={block.href} target="_blank" rel="noopener noreferrer">{block.label}</a>}.
        </p>
      )
    default:
      return <p>{block.text}</p>
  }
}

export default function LegalPage({ path, title, metaTitle, description, updated, intro, sections, children }) {
  const related = LEGAL_LINKS.filter((link) => link.to !== path)

  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`${SITE_URL}${path}`} />
        <meta property="og:url" content={`${SITE_URL}${path}`}/>
        <meta property="og:title" content={metaTitle} />
        <meta
          property="og:description"
          content={description}
        />
      </Helmet>

      <PublicNav />

      <div className="legal-page">
        <div className="page-header">
          <div className="nav-container">
            <div className="breadcrumb">
              <Link to="/">Home</Link> / {title}
            </div>
            <h1>{title}</h1>
            {updated && <p className="last-updated">Last updated: {updated}</p>}
          </div>
        </div>

        <main className="container legal-container">
          <article className="content-card">
            {intro && (
              <div className="highlight-box">
                <p>{intro}</p>
              </div>
            )}

            {sections?.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.blocks.map((block, i) => <Block key={i} block={block} />)}
              </section>
            ))}

            {children}
          </article>

          <nav className="legal-related" aria-label="Related pages">
            {related.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </nav>
        </main>
      </div>

      <Footer />
    </>
  )
}

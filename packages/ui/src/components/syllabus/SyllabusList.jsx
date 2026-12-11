import { Link } from 'react-router'
import { SmartLink } from '../navigation/SmartLink'
import '../content/Hero.css'
import './Syllabus.css'

/* The /syllabus page: a hero and one card per subject. Each card opens /syllabus/:subject.
   items come from getSyllabusSubjects() in @cbtpro/data/syllabus: [{ slug, title, icon, full }].
   Shared by the public site and the app. Props: items, homeHref (breadcrumb home). */
export function SyllabusList({ items, homeHref = '/' }) {
  return (
    <div className="syl">
      <header className="ui-hero">
        <div className="container">
          <div className="breadcrumb">
            <SmartLink to={homeHref}>Home</SmartLink> / Syllabus
          </div>
          <span className="ui-hero-badge">
            <i className="fa-solid fa-circle-check" aria-hidden="true"></i> Official JAMB UTME syllabus
          </span>
          <h1>JAMB Syllabus</h1>
          <p className="ui-hero-lead">
            Pick a subject to see the topics JAMB can test, what each topic covers and what you should be
            able to do.
          </p>
        </div>
      </header>

      <main className="container">
        <div className="syl-grid">
          {items.map((item) => (
            <Link key={item.slug} to={`/syllabus/${item.slug}`} className="syl-subject">
              <span className="syl-subject-tag">{item.full ? 'Full syllabus' : 'PDF'}</span>
              <span className="syl-subject-icon">
                {item.icon && <img src={item.icon} alt="" loading="lazy" />}
              </span>
              <h2>{item.title}</h2>
              <p>{item.full ? 'Every topic, its contents and objectives.' : 'The official JAMB syllabus.'}</p>
              <span className="syl-subject-go">
                View syllabus <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

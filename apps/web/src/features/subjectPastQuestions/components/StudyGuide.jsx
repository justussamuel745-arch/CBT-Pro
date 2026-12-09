import { SmartLink } from '@cbtpro/ui'
import { Reveal } from '@/components/common/Reveal'

/* Long-form study guide for one subject (content comes from data/subjectGuides.js).
   Each section can have paragraphs, a week-by-week plan (steps) and a list of points. */
export function StudyGuide({ guide }) {
  return (
    <div className="sp-guide">
      {guide.sections.map((section, i) => (
        <Reveal as="article" key={section.title} index={i % 3} className="sp-guide-section">
          <h3>{section.title}</h3>

          {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

          {section.steps && (
            <ol className="sp-guide-steps">
              {section.steps.map((step) => (
                <li key={step.label}>
                  <strong>{step.label}</strong>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          )}

          {section.points && (
            <ul className="sp-guide-points">
              {section.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
        </Reveal>
      ))}

      {guide.links.length > 0 && (
        <ul className="sp-guide-links">
          {guide.links.map((link) => (
            <li key={link.to}>
              {link.to.startsWith('#') ? (
                <a href={link.to}>{link.label} <i className="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
              ) : (
                <SmartLink to={link.to}>{link.label} <i className="fa-solid fa-arrow-right" aria-hidden="true"></i></SmartLink>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

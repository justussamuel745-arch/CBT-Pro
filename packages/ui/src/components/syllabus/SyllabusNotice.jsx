import './Syllabus.css'

/* A simple centred message for syllabus pages that have no full syllabus (yet).
   Children are the action buttons. Shared by the public site and the app. */
export function SyllabusNotice({ icon = 'fa-list-check', title, text, children }) {
  return (
    <main className="syl container">
      <section className="syl-notice">
        <span className="syl-notice-icon"><i className={`fa-solid ${icon}`} aria-hidden="true"></i></span>
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="syl-notice-actions">{children}</div>
      </section>
    </main>
  )
}

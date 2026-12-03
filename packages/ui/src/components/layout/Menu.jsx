import { memo } from 'react'
import { SmartLink } from '../navigation/SmartLink'
import { ThemeToggle } from './ThemeToggle'
import './Menu.css'

/* Slide-out drawer used by both sites. It knows nothing about auth or PWA:
   each app passes its own `sections` ([{ title, links: [{ icon, label, to }] }])
   and may place extra content (for example an install card) in `children`. */
export const Menu = memo(function Menu({ menuOpen, setMenuOpen, sections = [], children }) {
  const close = () => setMenuOpen(false)

  return (
    <>
      <nav className={`dash-menu-panel${menuOpen ? ' show' : ''}`} aria-label="Menu">
        <div className="dash-menu-panel-header">
          <div className="dash-menu-logo">CBT Pro</div>
          <button className="dash-menu-close" aria-label="Close menu" onClick={close}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {children}

        {sections.map((section) => (
          <div className="dash-menu-section" key={section.title}>
            <div className="dash-menu-section-title">{section.title}</div>
            {section.links.map((link) => (
              <SmartLink key={link.label} to={link.to} className={link.className} onClick={close}>
                <i className={`fa-solid ${link.icon}`}></i> {link.label}
              </SmartLink>
            ))}
          </div>
        ))}

        <div className="dash-menu-section">
          <div className="dash-menu-section-title">Appearance</div>
          <div className="theme-toggle-row">
            <span className="theme-toggle-label">
              <i className="fa-solid fa-circle-half-stroke"></i>
              Dark mode
            </span>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <div className={`dash-menu-overlay${menuOpen ? ' show' : ''}`} onClick={close}></div>
    </>
  )
})

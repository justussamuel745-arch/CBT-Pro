import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, SmartLink } from '@cbtpro/ui'
import { appUrl, LEGAL_LINKS } from '@cbtpro/data'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { GUEST_PATH, PUBLIC_NAV_LINKS } from '@/lib/config/publicLinks'
import './PublicNav.css'

/* The public site has no signed-in state (accounts live on the app), so visitors
   always get the guest actions, and sign-in links point at the app. */
const ACCOUNT_LINKS = [
  { icon: 'fa-right-to-bracket', label: 'Sign In / Sign Up', to: appUrl('/auth') },
  { icon: 'fa-user', label: 'Continue as guest', to: GUEST_PATH },
]

const DRAWER_SECTIONS = [
  { title: 'Explore', links: PUBLIC_NAV_LINKS },
  { title: 'Support', links: LEGAL_LINKS },
  { title: 'Account', links: ACCOUNT_LINKS },
]

/* Header for every public (crawlable) page. Small screens and tablets: menu icon left, logo,
   auth actions right. Desktop: logo left, the main links centered, auth actions right.
   Links to the app (syllabus, novel notes) are plain links; pages on this site use the router. */
export function PublicNav() {
  const { scrolled, progress } = useScrollProgress()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true"></div>

      <nav className={`public-nav${scrolled ? ' is-scrolled' : ''}`} aria-label="Main">
        <div className="nav-container">
          <div className="nav-content">
            <div>
              <button
                type="button"
                className="public-nav-burger"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <i className="fa-solid fa-bars"></i>
              </button>

              <Link to="/" className="logo">CBT Pro</Link>
            </div>

            <div className="public-nav-links">
              {PUBLIC_NAV_LINKS.map((link) =>
                link.external ? (
                  <SmartLink key={link.to} to={link.to} className="public-nav-link">
                    {link.label}
                  </SmartLink>
                ) : (
                  <NavLink key={link.to} to={link.to} className="public-nav-link">
                    {link.label}
                  </NavLink>
                )
              )}
            </div>

            <div className="nav-right">
              <SmartLink to={appUrl('/auth')} className="btn btn-primary">Get Started</SmartLink>
            </div>
          </div>
        </div>
      </nav>

      <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen} sections={DRAWER_SECTIONS} />
    </>
  )
}

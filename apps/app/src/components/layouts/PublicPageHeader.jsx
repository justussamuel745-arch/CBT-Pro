import { Link } from 'react-router'
import { SmartLink } from '@cbtpro/ui'
import { siteUrl } from '@cbtpro/data'
import { authStore } from '@/stores/authStore'
import './PublicPageHeader.css'

/* Slim header for the app pages anyone can open without signing in (syllabus, novel notes).
   Visitors go back to the public site; signed-in students go back to their dashboard. */
export function PublicPageHeader() {
  const token = authStore((state) => state.token)

  return (
    <nav className="ppage-nav" aria-label="Main">
      <div className="nav-container">
        <div className="nav-content">
          <SmartLink to={token ? '/' : siteUrl('/')} className="logo">CBT Pro</SmartLink>

          <div className="nav-right">
            <SmartLink to={siteUrl('/jamb-past-questions')} className="btn btn-outline ppage-nav-link">
              Past questions
            </SmartLink>
            {token
              ? <Link to="/" className="btn btn-primary">Dashboard</Link>
              : <Link to="/auth" className="btn btn-primary">Sign in</Link>}
          </div>
        </div>
      </div>
    </nav>
  )
}

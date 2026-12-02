import { useEffect, useState } from 'react'
import { SmartLink } from '@cbtpro/ui'
import { appUrl } from '@cbtpro/data'
import './InstallPrompt.css'

const DISMISS_KEY = 'web-install-dismissed'
const DISMISS_DURATION = 24 * 60 * 60 * 1000 // 1 day
const SHOW_DELAY = 2500

const wasDismissedRecently = () => {
  try {
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY))
    if (!dismissedAt) return false
    if (Date.now() - dismissedAt > DISMISS_DURATION) {
      localStorage.removeItem(DISMISS_KEY)
      return false
    }
    return true
  } catch {
    return false
  }
}

/* Bottom prompt on the public site. The install itself only happens in the app,
   so the button sends the visitor to the app's dedicated install page. */
export function InstallPrompt() {
  const [dismissed, setDismissed] = useState(wasDismissedRecently)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (dismissed) return
    const timer = setTimeout(() => setVisible(true), SHOW_DELAY)
    return () => clearTimeout(timer)
  }, [dismissed])

  function handleClose() {
    setVisible(false)
    try {
      localStorage.setItem(DISMISS_KEY, Date.now().toString())
    } catch {
      /* storage unavailable: the prompt simply shows again next visit */
    }
    setTimeout(() => setDismissed(true), 400)
  }

  if (dismissed) return null

  return (
    <div
      className={`web-install${visible ? ' is-visible' : ''}`}
      role="dialog"
      aria-modal="false"
      aria-label="Install the CBT Pro app"
    >
      <div className="web-install-icon" aria-hidden="true">
        <i className="fa-solid fa-mobile-screen-button"></i>
      </div>

      <div className="web-install-text">
        <strong>Install CBT Pro</strong>
        <span>One-tap access, offline practice and a distraction-free exam experience.</span>
      </div>

      <SmartLink to={appUrl('/install')} className="web-install-btn">
        <i className="fa-solid fa-download"></i> Install
      </SmartLink>

      <button type="button" className="web-install-close" onClick={handleClose} aria-label="Dismiss">
        <i className="fa-solid fa-xmark"></i>
      </button>
    </div>
  )
}

import { appUrl } from '@cbtpro/data'

/* Single source of truth for public navigation.
   Used by PublicNav, the mobile drawer and (recommended) the Footer,
   so every public page links to every other one for crawlers.
   `external: true` marks pages that live on the app (app.cbtpro.site) and open to everyone. */
export const PUBLIC_NAV_LINKS = [
  { icon: 'fa-book-open', label: 'JAMB Past Questions', to: '/jamb-past-questions' },
  { icon: 'fa-list-check', label: 'JAMB Syllabus', to: appUrl('/syllabus'), external: true },
  { icon: 'fa-book', label: 'Lekki Headmaster', to: appUrl('/novel/the-lekki-headmaster'), external: true },
  { icon: 'fa-circle-info', label: 'About', to: '/about' },
  { icon: 'fa-life-ring', label: 'Help Center', to: '/help' },
]

export const GUEST_PATH = '/jamb-past-questions'

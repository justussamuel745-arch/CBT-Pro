/* Addresses and constants shared by both sites. Cross-site links must be
   absolute, because www and app live on different subdomains. */
export const SITE_URL = 'https://www.cbtpro.site'
export const APP_URL = 'https://app.cbtpro.site'

/* Same VITE_BACKEND_URL variable in both apps' .env files. */
export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

export const ACTIVATION_PRICE = '1,500'

const join = (base, path = '/') => `${base}${path.startsWith('/') ? path : `/${path}`}`

/* siteUrl('/about') -> https://www.cbtpro.site/about */
export const siteUrl = (path) => join(SITE_URL, path)

/* appUrl('/auth') -> https://app.cbtpro.site/auth */
export const appUrl = (path) => join(APP_URL, path)

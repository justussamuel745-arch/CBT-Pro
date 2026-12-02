/* Site addresses shared by both apps. Cross-site links must be absolute,
   because www and app live on different subdomains. */
export const SITE_URL = 'https://www.cbtpro.site'
export const APP_URL = 'https://app.cbtpro.site'

const join = (base, path = '/') => `${base}${path.startsWith('/') ? path : `/${path}`}`

/* siteUrl('/about') -> https://www.cbtpro.site/about */
export const siteUrl = (path) => join(SITE_URL, path)

/* appUrl('/auth') -> https://app.cbtpro.site/auth */
export const appUrl = (path) => join(APP_URL, path)

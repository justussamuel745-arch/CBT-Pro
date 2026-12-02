# packages/

Code used by BOTH `apps/app` and `apps/web`. Anything used by only one
site stays inside that site.

```
packages/
  styles/   @cbtpro/styles   design tokens, base reset, shared layout CSS
    src/  tokens.css  base.css  layout.css  index.css (tokens + base)
  data/     @cbtpro/data     constants shared by both sites
    src/  site.js  (SITE_URL, APP_URL, siteUrl(), appUrl())
  ui/       @cbtpro/ui       shared React code, grouped by function
    src/
      components/
        layout/       Menu (drawer), ThemeToggle
        navigation/   SmartLink (router link or plain <a> for absolute URLs)
        content/      MarkdownContent (markdown + math)
        icons/        Ic (SVG icon set)
      hooks/          useAutoThemeColor
      index.js        public API
```

## Rules
- No `@/` alias imports, no auth/notification stores, no IndexedDB, no PWA code.
- Apps pass data in as props; shared code never reads app state.
- Cross-site links use absolute URLs (`appUrl('/auth')`, `siteUrl('/about')`).

## Using it
```js
import { Menu, SmartLink, MarkdownContent, Ic } from '@cbtpro/ui'
import { appUrl, siteUrl } from '@cbtpro/data'
import '@cbtpro/styles/index.css'    // tokens + base
import '@cbtpro/styles/layout.css'   // import AFTER page stylesheets (see layout.css header)
```
Add `"@cbtpro/styles": "*"`, `"@cbtpro/ui": "*"`, `"@cbtpro/data": "*"` to each app's
dependencies, then run `npm install` at the repo root.

## App-side migration (apps/app)
1. Delete `src/styles/{tokens,base,layout,index}.css`; import from `@cbtpro/styles` instead.
2. Delete `components/layouts/ThemeToggle.jsx`, `components/common/{Icons,MarkdownContent}.jsx`,
   `hooks/useAutoThemeColor.js`; import them from `@cbtpro/ui`.
3. Replace `components/layouts/Menu.jsx` with a thin wrapper that keeps the app-only parts:
```jsx
import { memo } from 'react'
import { Menu as BaseMenu } from '@cbtpro/ui'
import { authStore } from '@/stores/authStore'
import { MenuInstall } from './MenuInstall'

export const getMenuSections = (isActivated) => [/* unchanged dashboard sections */]

export const Menu = memo(function Menu({ menuOpen, setMenuOpen, sections }) {
  const isActivated = authStore((s) => s.isActivated)
  return (
    <BaseMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen}
              sections={sections ?? getMenuSections(isActivated)}>
      <MenuInstall onAutoInstall={() => setMenuOpen(false)} />
    </BaseMenu>
  )
})
```
4. Menu links to public pages (`/jamb-past-questions`, `/about`, `/syllabus`) will need
   `siteUrl(...)` once those pages move to `www`.
5. `lib/config/app.js`: import `SITE_URL` from `@cbtpro/data` instead of defining it.

## Kept out on purpose
- Web-only (move into `apps/web` when building it): Footer, PublicNav, Reveal,
  SectionHeader, StarRating, AnimatedWords, DemoSimulator, DemoQuestionCard,
  ReviewsSection, Breadcrumbs, FaqList, PillLinkList, Pagination, useInView,
  useScrollProgress, getUserRegion.
- App-only (stay in `apps/app`): Image (uses IndexedDB), MenuInstall, GoogleButton,
  useElementWidth, stores, auth, simulator, settings.
- Not ready: `subjects.js` imports image assets from `src/assets`, so the subject
  list can move to `@cbtpro/data` only after its images are separated out.

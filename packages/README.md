# packages/

Code used by BOTH `apps/app` and `apps/web`. Anything used by only one site stays in that site.

```
packages/
  styles/  @cbtpro/styles   design tokens, base reset, shared layout CSS
  data/    @cbtpro/data     site/app URLs, BACKEND_URL, ACTIVATION_PRICE, subjects (+images), formatName,
                            subjectSlug / findSubjectBySlug, hasPdfSyllabus, LEGAL_LINKS
                            Long content loads from sub-paths so it is not in every bundle:
                              @cbtpro/data/syllabus  syllabus data (mathematics.js ...), resolveSyllabus, getSyllabusSubjects
                              @cbtpro/data/novels    novel data (The Lekki Headmaster), getNovel
  api/     @cbtpro/api      ApiError, handleResponse, publicRequest, encrypt/decrypt
  ads/     @cbtpro/ads      Monetag only: MonetagController, loader, isCrawler, master ad switch
  ui/      @cbtpro/ui       shared React code, grouped by function
    src/components/
      layout/       Menu (drawer), ThemeToggle
      navigation/   SmartLink (router link, or plain <a> for absolute URLs)
      content/      MarkdownContent, QuestionImage, InlineText, Hero.css (shared gradient hero band)
      syllabus/     SyllabusTemplate, SyllabusList, SyllabusNotice (data from @cbtpro/data/syllabus)
      novel/        NovelTemplate (data from @cbtpro/data/novels)
      feedback/     Loading, Invalid
      icons/        Ic
    src/hooks/      useAutoThemeColor, useStickyOffset (keeps sticky bars under the page header)
```

## Rules
- No `@/` alias imports, no auth/notification stores, no IndexedDB, no PWA code.
- Apps pass data in as props; shared code never reads app state.
- Cross-site links are absolute: `appUrl('/auth')`, `siteUrl('/about')`.
- Ads: only Monetag is shared. Hilltop, AdSense and every other ad setting live in `apps/web`.

## Using it
```js
import { Menu, SmartLink, Loading, Invalid } from '@cbtpro/ui'
import { appUrl, siteUrl, SUBJECTS_DATA } from '@cbtpro/data'
import { publicRequest, ApiError } from '@cbtpro/api'
import { MonetagController } from '@cbtpro/ads'
import '@cbtpro/styles/index.css'    // tokens + base
import '@cbtpro/styles/layout.css'   // import AFTER page stylesheets
```

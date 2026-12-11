import { lekkiHeadmaster } from './lekkiHeadmaster.js'

/* Registry of novels that have a public study page at /novel/:novel (on both sites).
   Import it from '@cbtpro/data/novels' (not the main entry), so the long notes only load where they are used.
   To add another novel, create its data file in this folder and list it here. */
const NOVELS = [lekkiHeadmaster]

export const getNovel = (slug) => NOVELS.find((novel) => novel.slug === slug) ?? null
export const NOVEL_LIST = NOVELS

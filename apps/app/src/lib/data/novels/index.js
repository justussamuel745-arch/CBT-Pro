import { lekkiHeadmaster } from './lekkiHeadmaster'

/* Registry of novels that have a public study page at /novel/:novel.
   To add another novel, create its data file in this folder and list it here. */
const NOVELS = [lekkiHeadmaster]

export const getNovel = (slug) => NOVELS.find((novel) => novel.slug === slug) ?? null
export const NOVEL_LIST = NOVELS

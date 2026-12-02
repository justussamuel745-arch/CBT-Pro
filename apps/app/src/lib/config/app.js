/* App-only constants. Values both sites need (BACKEND_URL, ACTIVATION_PRICE)
   live in @cbtpro/data and are re-exported here so existing imports keep working. */
export { BACKEND_URL, ACTIVATION_PRICE } from '@cbtpro/data'

export const DOWNLOADED_SUBJECTS_KEY = 'cbtpro_downloaded_subjects'

export const EXAM_CONFIG = {
  GRACE_WINDOW_MINUTES: 30,
  EDIT_LOCK_MINUTES: 40
}

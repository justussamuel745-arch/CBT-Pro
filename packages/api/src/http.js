import { BACKEND_URL } from '@cbtpro/data'
import { ApiError } from './errors.js'

/**
 * Reads the JSON body and resolves `{ body, status }`.
 * Any non 2xx response is thrown as an `ApiError` ({ status, message, code }).
 */
export const handleResponse = async (res) => {
  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new ApiError({
      status: res.status,
      message: data?.message || data?.errors || data?.error || 'Request Failed',
      code: data?.code,
    })
  }

  return { body: data, status: res.status }
}

/* Public endpoints (no access token). Used by both sites. */
export const publicRequest = {
  async send(path, options = {}) {
    return handleResponse(await fetch(`${BACKEND_URL}${path}`, options))
  },
}

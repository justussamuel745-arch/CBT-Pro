import { handleResponse, publicRequest } from '@cbtpro/api';
import { fetchWithAuth } from './fetchWithAuth.js';

export const request = {
  /** Public endpoints (no access token). Shared with the public site. */
  send: publicRequest.send,

  /** Protected endpoints (adds the access token, refreshes it when expired). */
  async auth(path, options = {}) {
    return handleResponse(await fetchWithAuth(path, options));
  },
};

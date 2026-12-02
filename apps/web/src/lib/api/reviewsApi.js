import { publicRequest } from '@cbtpro/api'

export const sendReview = (review) => publicRequest.send('/api/reviews', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(review)
});

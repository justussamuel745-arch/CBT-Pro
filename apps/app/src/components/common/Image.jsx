import { memo } from 'react';
import { QuestionImage } from '@cbtpro/ui';
import { getImage } from '@lib/db/images';

/* App version of the shared question image: adds the offline (IndexedDB) fallback. */
export const Image = memo(function Image({ imageUrl }) {
  return <QuestionImage imageUrl={imageUrl} getOfflineImage={getImage} />
})

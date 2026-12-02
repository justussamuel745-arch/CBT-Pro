import { useState, memo, useEffect } from 'react'
import './QuestionImage.css'

/* Question image used by both sites. `getOfflineImage(imageUrl)` is optional:
   when it is given and the browser is offline, the image is read from it
   (it must resolve to { blob }) instead of the network. The app passes its
   IndexedDB reader; the public site passes nothing. */
export const QuestionImage = memo(function QuestionImage({ imageUrl, getOfflineImage }) {
  const [offlineImgUrl, setOfflineImageUrl] = useState('')

  useEffect(() => {
    if (navigator.onLine || !getOfflineImage) return
    getOfflineImage(imageUrl).then((image) => {
      setOfflineImageUrl(URL.createObjectURL(image.blob))
    })
  }, [imageUrl, getOfflineImage, setOfflineImageUrl])

  if (!navigator.onLine && getOfflineImage) {
    return <img src={offlineImgUrl} className="question-image" alt="Question image" />
  }

  return <img src={imageUrl} className="question-image" alt="Question image" />
})

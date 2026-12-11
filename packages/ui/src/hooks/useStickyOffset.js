import { useEffect } from 'react'

/* Keeps --sticky-top on the given element equal to the height of the page header (the first <nav>),
   so sticky bars and side lists sit right under it in every app and at every screen size.
   If the header is not sticky, the offset is 0. */
export function useStickyOffset(ref) {
  useEffect(() => {
    const root = ref.current
    const header = document.querySelector('nav')
    if (!root || !header) return undefined

    const update = () => {
      const sticky = ['sticky', 'fixed'].includes(getComputedStyle(header).position)
      root.style.setProperty('--sticky-top', sticky ? `${header.getBoundingClientRect().height}px` : '0px')
    }
    update()

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update)
      return () => window.removeEventListener('resize', update)
    }
    const observer = new ResizeObserver(update)
    observer.observe(header)
    return () => observer.disconnect()
  }, [ref])
}

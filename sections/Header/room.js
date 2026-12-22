import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

// Whether the bar holds on one line, measured. `roomFor` (entries.js) guesses it from the menu's
// letters, which is what a page has before its script runs; a guess knows neither the foundation's
// font nor how wide the links, the languages and the button beside the menu are. So once the page's
// fonts are in, the bar is looked at: where it runs past the page's margins, the menu moves to the
// phone's menu, and it comes back when the window is wide enough to try it again. A bar that fits
// is left as it was drawn.

// How far the bar runs past the page's margins, in pixels: 0 when it fits, and when the menu is in
// the phone's menu already. A menu that opens over the page (`fit-panel`) is no part of the bar.
function past(bar) {
  const button = bar.querySelector('[aria-controls="fit-phone-menu"]')
  if (!button || button.getClientRects().length) return 0
  const row = button.closest('.fit-wrap')
  const { paddingLeft, paddingRight } = getComputedStyle(row)
  const from = parseFloat(paddingLeft)
  const to = document.documentElement.clientWidth - parseFloat(paddingRight)
  let over = 0
  for (const part of row.querySelectorAll('a, button, summary')) {
    if (part.closest('.fit-panel')) continue
    const box = part.getBoundingClientRect()
    if (box.width) over = Math.max(over, box.right - to, from - box.left)
  }
  return over > 1 ? Math.ceil(over) : 0
}

/**
 * The width the menu shows from: `guess` while the bar fits, `none` where it is measured not to.
 *
 * @param {string} guess - a key of `AT` (parts.jsx)
 * @param {string} words - all the bar says, so that a change to it is measured afresh
 * @returns {[object, string]} the ref for the bar's box, and a key of `AT`
 */
export function useRoom(guess, words) {
  const bar = useRef(null)
  const needs = useRef(0) // the window's width below which the bar is known not to fit
  const [folded, setFolded] = useState(false)

  const look = useCallback(() => {
    // With a font on its way, the words are drawn in another, wider or narrower.
    if (!bar.current || document.fonts?.status === 'loading') return
    const width = document.documentElement.clientWidth
    const over = width < needs.current ? 0 : past(bar.current)
    if (over) needs.current = width + over
    setFolded(width < needs.current)
  }, [])

  // When the menu comes back it is measured before the page is painted, so a bar that still
  // doesn't fit is never seen.
  useLayoutEffect(() => {
    look()
  }, [look, folded])

  useEffect(() => {
    const afresh = () => {
      needs.current = 0
      look()
    }
    afresh()
    window.addEventListener('resize', look)
    document.fonts?.addEventListener?.('loadingdone', afresh)
    return () => {
      window.removeEventListener('resize', look)
      document.fonts?.removeEventListener?.('loadingdone', afresh)
    }
  }, [look, guess, words])

  return [bar, folded ? 'none' : guess]
}

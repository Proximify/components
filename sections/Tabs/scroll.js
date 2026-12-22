// What the tabs read of the window as it scrolls (browser-only, called from effects and clicks), and
// the ids of a tab and its panel.

// A part's tab and panel are named after the part's anchor (`section-…`), but never start as it does:
// the theme paints an element whose id starts with `section-` with its section's surface.
export const tabId = (id) => `tab-${id}`
export const panelId = (id) => `panel-${id}`

/** How far down the screen a bar of tabs reaches once stuck: what is stuck above it, then its own height. */
export function reach(bar) {
  const above = parseFloat(document.documentElement.style.getPropertyValue('--uw-sticky-top')) || 0
  return above + (bar?.offsetHeight || 0)
}

/** A smooth scroll, unless the visitor asks for less motion. */
export function motion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

/** The id an address's fragment names, as written (an address percent-encodes what isn't ASCII). */
export function fragmentId(hash) {
  const fragment = String(hash || '').replace(/^#/, '')
  try {
    return decodeURIComponent(fragment)
  } catch {
    return fragment
  }
}

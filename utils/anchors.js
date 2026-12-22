// The way back from a record's own page to the page above it: navigation, which reads the site's
// pages by design. Otherwise a section renders from its content, never from where it is: one that
// shows a record asks for it with its own fetch (utils/own.js), and a link to another section of the
// page is its author's (`#section-<its id>`).

// From a record's own page (/services/:slug) to the list it belongs to (/services). The page above
// is core's (`page.parent`, its one parent rule), and it is named as the site's menu names it, by its
// menu label, else its title (`getLabel()`). So no link an author writes is taken for the way back:
// each of those is the section's own.
//
// There is none for a page with no page above it, nor when the page above holds no sections and
// sends a visitor on to its first page with content (`getNavigableRoute()` is another page): the way
// back would not lead back. The route is the page's own, which kit's Link writes in the page's
// language; a plain click steps back to the page where the visitor left it (components/BackLink.jsx).

/** The page above the section's page, as the way back leads to it: `{ href, label }`, or null. */
export function wayBack(block) {
  const parent = block?.page?.parent
  if (!parent || typeof parent.getLabel !== 'function') return null
  const label = String(parent.getLabel() || '').trim()
  if (!label) return null
  const route = parent.getNavRoute()
  const website = parent.website
  if (website && website.normalizeRoute(parent.getNavigableRoute()) !== website.normalizeRoute(route)) return null
  return { href: route, label }
}

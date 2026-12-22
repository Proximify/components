import { stripTags } from '@uniweb/kit'
import { foldCase } from '../../components/records.js'

// The Header's front desk translations: from what the author wrote, or the site's pages, to the
// menu's entries, and from the entries to the width at which they fit beside the name.

// A page's name as people write it, its case and accents set aside.
const plainWords = (text) => foldCase(text || '').trim()

// An entry written as words alone — Services, not [Services](/services) — leads to the page those words
// name, by its menu label or its title, so what an author writes works as a link.
function pageNamed(website, text) {
  const wanted = plainWords(text)
  if (!wanted) return null
  const page = (website.getAllPages?.() || []).find((p) => plainWords(p.label) === wanted || plainWords(p.title) === wanted)
  return page ? page.navigableRoute || page.route || null : null
}

/**
 * The menu: the one the author wrote — as a list in the section, whose words translate with the rest
 * of the page, or as a yaml:nav block — else the site's pages for the header. In the list, an entry
 * is a link, a word with links under it (a group that opens), or a word naming a page, which leads
 * there; a word naming none is shown as it is, not as a control that does nothing. In the block, an
 * entry's `text` is a line about where it leads, shown under it in the menu that opens.
 *
 * @returns {Array<{ label: string, href: string|null, route?: string, description?: string, children: Array }>}
 */
export function menuItems(content, website) {
  const list = content.lists[0]
  if (list?.length) {
    const map = (entry) => {
      const link = entry.links?.[0]
      const label = link?.label || stripTags(entry.paragraphs?.[0] || '')
      const children = (entry.lists?.[0] || []).map(map)
      return {
        label,
        href: link?.href || (children.length ? null : pageNamed(website, label)),
        children,
      }
    }
    return list.map(map).filter((item) => item.label)
  }
  const written = Array.isArray(content.data?.nav) ? content.data.nav : null
  if (written?.length) {
    const map = (item) => ({
      label: item.label,
      href: item.href,
      description: typeof item.text === 'string' ? item.text.trim() : '',
      children: (item.children || []).map(map),
    })
    return written.map(map)
  }
  const map = (node) => ({
    label: node.label || node.title,
    href: node.navigableRoute || node.route,
    route: node.route,
    children: (node.children || []).filter((child) => child.hasContent !== false || child.children?.length).map(map),
  })
  return website.getPageHierarchy({ for: 'header' }).map(map)
}

/**
 * From which width the menu holds on one line beside the name and the tools: `lg`, `xl`, `wide`
 * (1400px) or `2xl`. Until then it moves to the phone's menu, rather than running past the bar's
 * edge. A long menu is many entries, or long words, as French has. This is what a page has to go by
 * before its script runs, so it is a guess: in a narrow font, six entries of 48 to 52 letters need
 * about 1100px beside the name and tools, and seven of 84, in French, about 1350px. Where the bar
 * proves too wide for the window, `useRoom` (room.js) moves the menu.
 */
export function roomFor(items) {
  const letters = items.reduce((n, item) => n + String(item.label || '').length, 0)
  return letters > 90 ? '2xl' : letters > 66 ? 'wide' : letters > 40 ? 'xl' : 'lg'
}

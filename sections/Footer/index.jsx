import { useWebsite } from '@uniweb/kit'
import { isProfile } from '../../components/ContactGroups.jsx'
import Form from '../../components/Form.jsx'
import { localesOf } from '../../utils/locales.js'
import { words } from '../../utils/words.js'
import Row from './Row.jsx'
import WithColumns from './WithColumns.jsx'
import LABELS from './labels.js'
import { entriesOf, logoOf } from '../../utils/content.js'

// The foot of every page. The front desk reads the name, the lines, the columns the author wrote or
// the site's pages, the links and the sign-up form, and hands them to the arrangement: columns of
// links, with or without a closing band above them (WithColumns), or a single row (Row).

// The columns the author wrote — as headings, each with its lines and links under it, which
// translate with the rest of the page; or as a list, each top entry a column's title and its entries
// links or lines — else the site's pages for the footer: a page with pages under it is a column of them.
function columnsOf(content, website, labels) {
  if (content.items.length) {
    return content.items.map((item) => ({
      title: item.title,
      entries: entriesOf(item),
    }))
  }
  const written = content.lists[0]
  if (written?.length) {
    return written.map((group) => ({
      title: group.paragraphs?.[0],
      entries: (group.lists?.[0] || []).map((entry) => ({ link: entry.links?.[0], text: entry.paragraphs?.[0] })),
    }))
  }
  const pages = website.getPageHierarchy({ for: 'footer' })
  const loose = pages.filter((page) => !page.children?.length)
  const columns = pages
    .filter((page) => page.children?.length)
    .map((page) => ({
      plain: page.label || page.title,
      entries: page.children.map((child) => ({ link: { href: child.navigableRoute || child.route, label: child.label || child.title } })),
    }))
  if (loose.length) {
    columns.unshift({
      plain: labels.explore,
      entries: loose.map((page) => ({ link: { href: page.navigableRoute || page.route, label: page.label || page.title } })),
    })
  }
  return columns
}

export default function Footer({ content, params, block }) {
  const { website } = useWebsite()
  const labels = words(content, LABELS)
  const band = params.layout === 'band'
  const profiles = content.links.filter(isProfile)
  const plain = content.links.filter((link) => !isProfile(link))
  // The first link that is not a profile is the site's main action wherever the footer gives one a
  // place: the closing band's button, and the phone's action bar. It is then not one of the legal pages.
  const main = band || params.actionBar ? plain[0] : null
  const [line, ...fine] = content.paragraphs
  const form = content.data.form

  const props = {
    label: content.pretitle,
    name: content.title,
    line,
    fine,
    logo: logoOf(content.images),
    columns: columnsOf(content, website, labels),
    profiles,
    legal: main ? plain.slice(1) : plain,
    locales: localesOf(website),
    labels,
    signUp: form ? (
      <Form definition={form} block={block} formId={params.formId || 'sign-up'} labels={labels} fieldLabels={{ email: labels.email }} columns={1} className="mt-8 max-w-md" />
    ) : null,
    bar: params.actionBar && main ? main : null,
  }

  if (params.layout === 'row') return <Row {...props} />
  return <WithColumns {...props} band={band ? { action: main } : null} />
}

import { P, Text, stripTags, usePageState } from '@uniweb/kit'
import { Actions } from '../../components/Action.jsx'
import Say from '../../components/Say.jsx'
import Collection from '../../components/Collection.jsx'
import Head from '../../components/Head.jsx'
import { SHAPES } from '../../components/Person.jsx'
import { isWeb, personOf, web } from '../../components/records.js'
import { words } from '../../utils/words.js'
import LABELS from './labels.js'
import StructuredRecords from '../../components/StructuredRecords.jsx'
import { firstPicture, linksOf } from '../../utils/content.js'

const LAYOUTS = ['cards', 'portraits', 'list', 'names']

// Each grid's columns at each width, with the classes that draw them: whole strings, so Tailwind
// finds them when it reads this file.
const GRIDS = {
  cards: {
    2: { cols: 'sm:grid-cols-2', at: { base: 1, sm: 2, lg: 2 } },
    3: { cols: 'sm:grid-cols-2 lg:grid-cols-3', at: { base: 1, sm: 2, lg: 3 } },
    4: { cols: 'sm:grid-cols-2 lg:grid-cols-4', at: { base: 1, sm: 2, lg: 4 } },
  },
  portraits: {
    2: { cols: 'grid-cols-2', at: { base: 2, sm: 2, lg: 2 } },
    3: { cols: 'grid-cols-2 lg:grid-cols-3', at: { base: 2, sm: 2, lg: 3 } },
    4: { cols: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4', at: { base: 2, sm: 3, lg: 4 } },
  },
}
// A group of names as a directory's row: the department's name, then its people, side by side on a
// wide screen.
const BESIDE = 'grid gap-x-10 gap-y-5 border-t border-border pt-8 lg:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]'

const SPAN = {
  base: { 1: '', 2: 'col-span-2' },
  sm: { 1: 'sm:col-span-1', 2: 'sm:col-span-2', 3: 'sm:col-span-3' },
  lg: { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4' },
}

// What a card after `n` people spans at each width: what is left of the last row, or a row of its own.
function spanAfter(n, at) {
  const rest = (cols) => cols - (n % cols)
  return [SPAN.base[rest(at.base)], SPAN.sm[rest(at.sm)], SPAN.lg[rest(at.lg)]].filter(Boolean).join(' ')
}

const plain = (text) => stripTags(Array.isArray(text) ? text.join(' ') : String(text ?? '')).trim()

// How to reach someone written in the section: their links, each by what it leads to.
function linkWays(links = []) {
  return links
    .filter((link) => link?.href && link.label)
    .map(({ href, label: text }) => {
      if (/^mailto:/i.test(href)) return { href, text, glyph: 'mail' }
      if (/^tel:/i.test(href)) return { href, text, glyph: 'phone' }
      if (isWeb(href)) return web(href, text)
      return { href, text, glyph: 'arrow' }
    })
}

// One shape for a person — the entry the collection draws (components/Collection.jsx) — whether a
// `@std/person` record (components/records.js `personOf`: plain text, a markdown bio) or written in
// the section (the parser's text, which may carry bold or a link).
function fromRecord(record, i) {
  const person = personOf(record)
  return { ...person, key: person.key || `record-${i}`, html: false, plainName: person.name, more: [] }
}

function fromItem(item, i) {
  const [lead = '', ...more] = item.paragraphs || []
  return {
    key: `item-${i}`,
    html: true,
    name: item.title,
    plainName: plain(item.title),
    role: item.subtitle || '',
    department: item.pretitle || '',
    lead,
    bio: '',
    more,
    location: '',
    photo: firstPicture(item.images),
    ways: linkWays(linksOf(item)),
    route: null,
  }
}

// The people under each department, the departments in the order they first appear. Those with
// none stand together under no heading.
function byDepartment(people) {
  const groups = new Map()
  for (const person of people) {
    const key = plain(person.department)
    if (!groups.has(key)) groups.set(key, { key, name: key ? person.department : '', html: person.html, people: [] })
    groups.get(key).people.push(person)
  }
  return [...groups.values()]
}

// The section's closing invitation, such as booking a visit: its closing line and its links. As a
// card lit from below, it takes what is left of the last row of a grid of people; under the people,
// it is the line beside the buttons.
function ClosingCard({ line, links, span = '' }) {
  return (
    <li className={`fit-panel fit-edge fit-glow fit-glow-floor flex flex-col items-center justify-center overflow-clip p-8 text-center sm:p-10 ${span}`}>
      {line ? <P text={line} className="fit-lede max-w-lg !text-[color:var(--heading)]" /> : null}
      <Actions links={links} className={`justify-center ${line ? 'mt-7' : ''}`} />
    </li>
  )
}

function ClosingLine({ line, links }) {
  if (!line && !links.length) return null
  return (
    <div className="mt-12 flex flex-col gap-6 border-t border-border pt-8 lg:flex-row lg:items-center lg:justify-between">
      {line ? <P text={line} className="fit-lede max-w-2xl" /> : null}
      <Actions links={links} className="shrink-0" />
    </div>
  )
}

/**
 * The people of a team, each with a portrait, a name, a role, a line about them and how to reach
 * them: first those of the `@std/person` records a fetch gives the section, in the order the query
 * puts them (`sort: order`) — each leading to their own page when the site gives people one — then
 * those the author wrote in it, its items. Either may be all there is.
 *
 * On cards (the portrait tall, square or round), as a grid of portraits, one to a row beside the
 * whole story, or by their names with no pictures; in groups by department, under its name, or, for
 * names, beside it, as a directory reads. With `filter`, a row of buttons shows one department's
 * people at a time, and the choice stays with the page, as Projects does for a kind of work. Photos
 * follow the site's `portraits`. The section's closing line and links invite a next step: a card
 * filling the last row of a grid that has room for one, else the line and buttons under the people.
 */
function TeamSection({ content, params, block }) {
  const labels = words(content, LABELS)
  // The department a visitor chose, kept with the page.
  const [department, setDepartment] = usePageState(`team:${block?.stableId ?? block?.id ?? ''}`, '')
  const records = Array.isArray(content.data?.people) ? content.data.people : []
  const people = [
    ...records.map(fromRecord).filter((person) => person.name),
    ...(content.items || []).filter((item) => item?.title).map(fromItem),
  ]
  const layout = LAYOUTS.includes(params.layout) ? params.layout : 'cards'
  const shape = SHAPES[params.picture] ? params.picture : 'portrait'
  const grids = GRIDS[layout === 'portraits' ? 'portraits' : 'cards']
  const grid = grids[String(params.columns)] || grids[3]
  const headed = Boolean(content.pretitle || content.title || content.subtitle || content.paragraphs?.[0])
  const head = <Head pretitle={content.pretitle} title={content.title} subtitle={content.subtitle} lede={content.paragraphs?.[0]} />
  const line = content.paragraphs?.[1] || ''
  const links = (content.links || []).filter((link) => link?.href && link.label).slice(0, 2)

  // No one to show: while the records are on their way, or when their question failed, the heading;
  // with words for it (`empty`), the heading and those words; with none, nothing at all.
  if (!people.length) {
    if (block?.dataLoading || block?.dataError?.people) return <div className="fit-wrap">{head}</div>
    if (!labels.empty) return null
    return (
      <div className="fit-wrap">
        {head}
        <p className="fit-copy mt-8 max-w-2xl border-t border-border pt-6">{labels.empty}</p>
        <ClosingLine line={line} links={links} />
      </div>
    )
  }

  // The departments, in the order they first appear; the buttons show one at a time.
  const departments = []
  for (const person of people) {
    const key = plain(person.department)
    if (key && !departments.some((department) => department.key === key)) departments.push({ key, words: person.department })
  }
  const filtering = Boolean(params.filter) && departments.length > 1
  const chosen = filtering && departments.some((one) => one.key === department) ? department : ''
  const shown = chosen ? people.filter((person) => plain(person.department) === chosen) : people

  const grouped = Boolean(params.groups) && shown.some((person) => plain(person.department))
  const groups = grouped ? byDepartment(shown) : [{ key: '', name: '', html: false, people: shown }]
  // Under a department's heading, a person's name is a step lower.
  const level = grouped ? 'h4' : 'h3'
  // Names in groups make a directory: each department's name beside its people on a wide screen, under
  // a rule across both.
  const beside = grouped && layout === 'names'
  const lastCount = groups[groups.length - 1].people.length
  // The invitation closes a grid of cards or portraits as a card when, at its widest, its last row
  // has a place left.
  const card = (layout === 'cards' || layout === 'portraits') && links.length > 0 && lastCount % grid.at.lg !== 0

  return (
    <div className="fit-wrap">
      {head}
      {filtering ? (
        <div role="group" aria-label={labels.filter || undefined} className={`flex flex-wrap gap-2 ${headed ? 'mt-10' : ''}`}>
          {[{ key: '', words: labels.all }, ...departments].map(({ key, words: name }) => (
            <button key={key || '*'} type="button" aria-pressed={chosen === key} onClick={() => setDepartment(key)} className={`fit-chip ${chosen === key ? 'fit-chip-on' : ''}`}>
              <Say as="span" text={name} />
            </button>
          ))}
        </div>
      ) : null}
      {groups.map((group, g) => (
        <div key={group.key || `group-${g}`} className={[g ? (beside ? 'mt-10' : 'mt-14') : filtering ? 'mt-8' : headed ? 'mt-12' : '', beside ? BESIDE : ''].filter(Boolean).join(' ')}>
          {beside ? (
            <div className="min-w-0">{group.name ? <Text as="h3" text={group.name} html={group.html} className="fit-label" /> : null}</div>
          ) : group.name ? (
            <Text as="h3" text={group.name} html={group.html} className="fit-label mb-6" />
          ) : null}
          <Collection
            layout={layout === 'list' || layout === 'names' ? 'rows' : 'cards'}
            look={layout === 'portraits' ? 'portraits' : layout === 'names' ? 'names' : 'people'}
            entries={group.people}
            cols={grid.cols}
            shape={shape}
            grouped={grouped}
            level={level}
            after={card && g === groups.length - 1 ? <ClosingCard line={line} links={links} span={spanAfter(lastCount, grid.at)} /> : null}
          />
        </div>
      ))}
      {card ? null : <ClosingLine line={line} links={links} />}
    </div>
  )
}

// The section, and its people stated in schema.org's words (components/StructuredRecords.jsx).
export default function Team(props) {
  return (
    <>
      <TeamSection {...props} />
      <StructuredRecords block={props.block} type="@std/person" records={props.content?.data?.people} />
    </>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Team.className = 'fit-band'

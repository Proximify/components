import { stripTags, usePageState, useWebsite } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Collection from '../../components/Collection.jsx'
import Head from '../../components/Head.jsx'
import Say, { plain } from '../../components/Say.jsx'
import { projectOf } from '../../components/records.js'
import { yearOf } from '../../utils/dates.js'
import { fill, words } from '../../utils/words.js'
import LABELS from './labels.js'
import { firstPicture } from '../../utils/content.js'

const LAYOUTS = ['cards', 'tiles', 'list']
const FOCUS = { center: '50% 50%', top: '50% 15%', bottom: '50% 85%', left: '15% 50%', right: '85% 50%' }
// Each arrangement, as the collection draws it.
const DRAWN = { cards: 'cards', tiles: 'tiles', list: 'rows' }

// When the work was done: the year it was finished, or since when a project still under way has
// run, when it has no end date.
function when(project, locale, labels) {
  if (project.endDate) return yearOf(project.endDate, locale)
  const start = yearOf(project.startDate, locale)
  return start && project.status === 'in-progress' ? fill(labels.since, { year: start }) : start
}

// A kind of work as the buttons compare it: its words, without the markup an author's may carry.
const kindOf = (words) => stripTags(Array.isArray(words) ? words.join(' ') : String(words ?? '')).trim()

// A project as an entry, from its record: its kind of work and when over its name, who it was for
// under it, its line (in a list, its line and its summary), the figures it achieved and its own page,
// its words plain text.
function fromRecord(project, i, { locale, labels, results, list }) {
  return {
    key: project.key || `record-${i}`,
    href: project.route,
    more: project.route && labels.more,
    picture: project.thumbnail,
    label: plain(project.category),
    kindKey: project.category,
    when: plain(when(project, locale, labels)),
    name: plain(project.title),
    subtitle: plain([project.client, project.role].filter(Boolean).join(' · ')),
    line: plain(list ? project.tagline : project.tagline || project.summary),
    summary: plain(list ? project.summary : ''),
    figures: project.results.slice(0, results).map((result) => ({ figure: result.value, label: result.metric })),
  }
}

// A project written in the section, as an entry: its kind of work over its name, who it was for
// under it, a line (in a list, its summary after it), its picture, and where its link leads, the
// link's words saying so.
function fromItem(item, i, { list }) {
  const link = item.links?.[0]?.href ? item.links[0] : null
  return {
    key: `item-${i}`,
    href: link?.href || null,
    more: link?.label || '',
    picture: firstPicture(item.images),
    label: item.pretitle,
    kindKey: kindOf(item.pretitle),
    name: item.title,
    subtitle: item.subtitle,
    line: item.paragraphs?.[0] || '',
    summary: list ? item.paragraphs?.[1] || '' : '',
  }
}

/**
 * Past work, as a collection (components/Collection.jsx): first the `@std/project` records the
 * section is given (components/records.js `projectOf`), in the order their query puts them, then the
 * projects written in it, its items. Each with its picture (a record's thumbnail, else its main
 * picture), its kind of work and when, its name, who it was for, a line about it and the figures it
 * achieved. A project with a page of its own — a parametric page under the page of its query —
 * leads to it.
 *
 * As cards with the picture on top, as tiles with the name over the picture, or as a list with the
 * picture beside the words, its summary and up to three results. With `filter`, a row of buttons
 * shows one kind of work at a time, and the choice stays with the page while a visitor reads a
 * project and comes back.
 */
export default function Projects({ content, params, block }) {
  const { website } = useWebsite()
  const locale = website?.getActiveLocale?.()
  const labels = words(content, LABELS)
  const layout = LAYOUTS.includes(params.layout) ? params.layout : 'cards'
  const columns = ['2', '3', '4'].includes(String(params.columns)) ? String(params.columns) : '3'
  const results = params.showResults !== false ? (layout === 'list' ? 3 : layout === 'cards' ? 1 : 0) : 0
  const list = layout === 'list'
  const records = (Array.isArray(content.data?.projects) ? content.data.projects : []).map(projectOf).filter((project) => project.title)
  const all = [
    ...records.map((project, i) => fromRecord(project, i, { locale, labels, results, list })),
    ...(content.items || []).filter((item) => item?.title).map((item, i) => fromItem(item, i, { list })),
  ]

  // The kinds of work, in the order they first appear; the buttons show one at a time.
  const kinds = []
  for (const project of all) {
    if (project.kindKey && !kinds.some((kind) => kind.key === project.kindKey)) kinds.push({ key: project.kindKey, words: project.label })
  }
  const filtering = Boolean(params.filter) && kinds.length > 1
  const [kind, setKind] = usePageState(`projects:${block?.stableId ?? block?.id ?? ''}`, '')
  const chosen = filtering && kinds.some((one) => one.key === kind) ? kind : ''
  const entries = chosen ? all.filter((project) => project.kindKey === chosen) : all

  const link = content.links?.[0]?.href && content.links[0].label ? content.links[0] : null
  const headed = Boolean(content.pretitle || content.title || content.paragraphs?.[0] || link)
  const top = headed ? (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs?.[0]} />
      {link ? <Action link={link} kind="go" className="shrink-0 self-start lg:self-auto" /> : null}
    </div>
  ) : null

  // No projects: while the records are on their way, or when their question failed, the heading; with
  // words for it (`empty`), the heading and those words; with none, nothing at all.
  if (!all.length) {
    if (block?.dataLoading || block?.dataError?.projects) return <div className="fit-wrap">{top}</div>
    if (!labels.empty) return null
    return (
      <div className="fit-wrap">
        {top}
        <p className={`fit-copy max-w-2xl border-t border-border pt-6 ${headed ? 'mt-8' : ''}`}>{labels.empty}</p>
      </div>
    )
  }

  const gap = filtering ? 'mt-8' : headed ? (layout === 'list' ? 'mt-10' : 'mt-12') : ''

  return (
    <div className="fit-wrap">
      {top}
      {filtering ? (
        <div role="group" aria-label={labels.filter || undefined} className={`flex flex-wrap gap-2 ${headed ? 'mt-10' : ''}`}>
          {[{ key: '', words: plain(labels.all) }, ...kinds].map(({ key, words: name }) => (
            <button key={key || '*'} type="button" aria-pressed={chosen === key} onClick={() => setKind(key)} className={`fit-chip ${chosen === key ? 'fit-chip-on' : ''}`}>
              <Say as="span" text={name} />
            </button>
          ))}
        </div>
      ) : null}
      <Collection layout={DRAWN[layout]} entries={entries} columns={columns} top={gap} large={list} focus={FOCUS[params.focus] || FOCUS.center} />
    </div>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Projects.className = 'fit-band'

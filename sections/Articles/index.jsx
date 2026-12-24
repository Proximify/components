import { stripTags, usePageState, useWebsite } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Collection from '../../components/Collection.jsx'
import Head from '../../components/Head.jsx'
import Say, { plain } from '../../components/Say.jsx'
import { articleOf } from '../../components/records.js'
import { longDate } from '../../utils/dates.js'
import { fill, words } from '../../utils/words.js'
import LABELS from './labels.js'
import StructuredRecords from '../../components/StructuredRecords.jsx'
import Lines from './Lines.jsx'
import { firstPicture } from '../../utils/content.js'

// Articles, as a collection (components/Collection.jsx): a lead story with the rest beside it, a grid
// of cards, or a plain list; or as dated lines, each its date and its title as a sentence (Lines.jsx).
// First the `@std/article` records the section is given (components/records.js `articleOf`), in the
// order their query puts them — newest first, when it sorts them so — then the articles written in
// it, its items. Each its picture, the label it is filed under, its
// date and author, its title and a line, leading to its own page. With `filter`, a row of buttons
// shows the articles about one topic at a time — a record's own tags, or what a written one is filed
// under — and the choice stays with the page while a visitor reads one and comes back, as Projects
// does for a kind of work.

// Each arrangement, as the collection draws it.
const DRAWN = { lead: 'lead', cards: 'cards', list: 'rows', lines: null }

// A topic as the words its button shows and the key it chooses.
const topicOf = (words) => stripTags(Array.isArray(words) ? words.join(' ') : String(words ?? '')).trim()

function ArticlesSection({ content, params, block }) {
  const { website } = useWebsite()
  const labels = words(content, LABELS)
  const locale = website.getActiveLocale()
  const layout = params.layout in DRAWN ? params.layout : 'lead'
  const columns = ['2', '3', '4'].includes(String(params.columns)) ? String(params.columns) : '3'

  // An article as an entry, from its record: where it leads, its picture, its label, its date and
  // author, its title and its line; or written in the section: what it is filed under over its title,
  // its date and author as the line under it, its line, its picture, and where its link leads.
  const entries = [
    ...(content.data?.articles || []).map(articleOf).map((article, i) => ({
      key: article.key || `record-${i}`,
      href: article.route,
      more: article.route && labels.read,
      picture: article.picture,
      label: plain(article.label),
      topics: article.tags.map(topicOf).filter(Boolean),
      when: plain([longDate(article.date, locale), article.author ? fill(labels.by, { author: article.author }) : ''].filter(Boolean).join(' · ')),
      name: plain(article.title),
      line: plain(article.excerpt),
    })),
    ...(content.items || []).filter((item) => item?.title).map((item, i) => {
      const to = item.links?.[0]?.href ? item.links[0] : null
      return {
        key: `item-${i}`,
        href: to?.href || null,
        more: to?.label || '',
        picture: firstPicture(item.images),
        label: item.pretitle,
        topics: [topicOf(item.pretitle)].filter(Boolean),
        when: item.subtitle,
        name: item.title,
        line: item.paragraphs?.[0] || '',
      }
    }),
  ]

  // The topics, in the order they first appear; the buttons show the articles about one at a time.
  const topics = []
  for (const entry of entries) {
    for (const key of entry.topics) if (!topics.some((topic) => topic.key === key)) topics.push({ key, words: key })
  }
  const filtering = Boolean(params.filter) && topics.length > 1
  const [topic, setTopic] = usePageState(`articles:${block?.stableId ?? block?.id ?? ''}`, '')
  const chosen = filtering && topics.some((one) => one.key === topic) ? topic : ''
  const shown = chosen ? entries.filter((entry) => entry.topics.includes(chosen)) : entries

  const head = (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs?.[0]} />
      {content.links?.[0] ? <Action link={content.links[0]} kind="go" className="self-start lg:self-auto" /> : null}
    </div>
  )

  // Nothing to show: while the records are on their way, or when their question failed, the heading;
  // with words for it (`empty`), the heading and those words; with none, nothing at all.
  if (!entries.length) {
    if (block?.dataLoading || block?.dataError?.articles) return <div className="fit-wrap">{head}</div>
    if (!labels.empty) return null
    return (
      <div className="fit-wrap">
        {head}
        <p className="fit-lede mt-10">{labels.empty}</p>
      </div>
    )
  }

  return (
    <div className="fit-wrap">
      {head}
      {filtering ? (
        <div role="group" aria-label={labels.filter || undefined} className="mt-10 flex flex-wrap gap-2">
          {[{ key: '', words: plain(labels.all) }, ...topics].map(({ key, words: name }) => (
            <button key={key || '*'} type="button" aria-pressed={chosen === key} onClick={() => setTopic(key)} className={`fit-chip ${chosen === key ? 'fit-chip-on' : ''}`}>
              <Say as="span" text={name} />
            </button>
          ))}
        </div>
      ) : null}
      {layout === 'lines' ? (
        <Lines entries={shown} top={filtering ? 'mt-8' : undefined} />
      ) : (
        <Collection layout={DRAWN[layout]} entries={shown} columns={columns} top={filtering ? 'mt-8' : undefined} pictures={layout !== 'list'} />
      )}
    </div>
  )
}

// The section, and its articles stated in schema.org's words (components/StructuredRecords.jsx).
export default function Articles(props) {
  return (
    <>
      <ArticlesSection {...props} />
      <StructuredRecords block={props.block} type="@std/article" records={props.content?.data?.articles} />
    </>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Articles.className = 'fit-band'

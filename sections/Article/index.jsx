import { P, useWebsite } from '@uniweb/kit'
import { LongText } from '../../components/Record.jsx'
import Words from '../../components/Words.jsx'
import { plain } from '../../components/Say.jsx'
import { articleOf } from '../../components/records.js'
import { wayBack } from '../../utils/anchors.js'
import { longDate } from '../../utils/dates.js'
import { fill, words } from '../../utils/words.js'
import LABELS from './labels.js'
import StructuredRecords from '../../components/StructuredRecords.jsx'

/**
 * One article in full: the `@std/article` record its key is given, whole (components/records.js
 * `articleOf`) — on the page made for each article, the one its address names; anywhere else, the
 * one the section's own fetch names. Its title, the label it is filed under, its date and author, its
 * picture, and its text as written, drawn by kit. With no article, it draws nothing.
 *
 * The way back leads to the page above, by its name (utils/anchors.js `wayBack`). Under the
 * article, the section's own note, said of every article it shows.
 */
function ArticleSection({ content, block, parts }) {
  const { website } = useWebsite()
  const labels = words(content, LABELS)
  const record = content.data?.article
  if (!record) return block?.dataLoading ? <div className="min-h-[30rem]" /> : null

  const article = articleOf(record)
  const note = content.paragraphs?.[0]
  const meta = [longDate(article.date, website.getActiveLocale()), article.author ? fill(labels.by, { author: article.author }) : ''].filter(Boolean).join(' · ')
  return (
    <article className="fit-wrap">
      <Words look="article" back={wayBack(block)} label={plain(article.label)} heading={plain(article.title)} note={meta} />
      {article.picture ? (
        <img src={article.picture.url} alt="" width={article.picture.width} height={article.picture.height} decoding="async" className="mx-auto mt-9 aspect-[16/9] w-full max-w-4xl rounded-[var(--fit-radius)] object-cover" />
      ) : null}
      <LongText value={article.body} block={block} className="mx-auto mt-10" parts={parts} />
      {note ? (
        <footer className="mx-auto mt-10 max-w-[44rem] border-t border-border pt-6">
          <P text={note} className="fit-small" />
        </footer>
      ) : null}
    </article>
  )
}

// The section, and its article stated in schema.org's words (components/StructuredRecords.jsx).
export default function Article(props) {
  return (
    <>
      <ArticleSection {...props} />
      <StructuredRecords block={props.block} type="@std/article" records={props.content?.data?.article} />
    </>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Article.className = 'fit-band-tight'

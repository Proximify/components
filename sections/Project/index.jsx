import { Link, useWebsite } from '@uniweb/kit'
import BackLink from '../../components/BackLink.jsx'
import Figures from '../../components/Figures.jsx'
import Glyph from '../../components/Glyph.jsx'
import Photo from '../../components/Photo.jsx'
import { Chips, Facts, LongText, Panel, Pictures, STICKY } from '../../components/Record.jsx'
import Words from '../../components/Words.jsx'
import { plain } from '../../components/Say.jsx'
import { projectOf } from '../../components/records.js'
import { wayBack } from '../../utils/anchors.js'
import { monthFormat, monthOf, monthRange } from '../../utils/dates.js'
import { fill, words } from '../../utils/words.js'
import LABELS from './labels.js'

// ─── When ────────────────────────────────────────────────────────────────────

// When the work was done, as a fact in the page's language: since when a project still under way
// has run, the months it ran from and to, or the month it was finished.
function dateFact(project, locale, labels) {
  const start = monthOf(project.startDate)
  const end = monthOf(project.endDate)
  if (start && !end && project.status === 'in-progress') return { name: labels.since, value: monthFormat(locale, start.year).format(start.date) }
  if (start && end) return { name: labels.dates, value: monthRange(start, end, locale) }
  if (end) return { name: labels.finished, value: monthFormat(locale, end.year).format(end.date) }
  if (start) return { name: labels.dates, value: monthFormat(locale, start.year).format(start.date) }
  return null
}

// ─── Parts ───────────────────────────────────────────────────────────────────

// The kind of work, the name, its line under it and the summary.
function Title({ project }) {
  return <Words look="project" label={plain(project.category)} heading={plain(project.title)} subtitle={plain(project.tagline)} lede={plain(project.summary)} />
}

// Who it was for, the role, when and how long: each a fact under its name. A client that is the
// project's own name says nothing more.
function factsOf(project, locale, labels) {
  const { client } = project
  return [
    client && client !== project.title ? { name: labels.client, value: client } : null,
    project.role ? { name: labels.role, value: project.role } : null,
    dateFact(project, locale, labels),
    project.duration ? { name: labels.duration, value: project.duration } : null,
  ].filter((fact) => fact && fact.value)
}

// The finished work, where it can be seen.
function Visit({ project, labels }) {
  const { url } = project
  if (!url || !labels.visit) return null
  return (
    <Link href={url} className="fit-go">
      {labels.visit}
      <Glyph name="external" size={16} />
    </Link>
  )
}

// What it achieved: each figure in the light's colour, what it measured under it
// (components/Figures.jsx, the `achieved` look): in the panel two to a row, in the band up to four.
function Results({ results, labels, band = false }) {
  return <Figures look="achieved" entries={results.map((result) => ({ figure: result.value, label: result.metric }))} title={labels.results} band={band} />
}

// What the client said, and who said it.
function Said({ testimonial, className = '' }) {
  const quote = testimonial?.quote
  if (!quote) return null
  const { author, role } = testimonial
  return (
    <figure className={`fit-panel p-7 sm:p-8 ${className}`}>
      <Glyph name="quote" size={30} className="text-link" />
      <blockquote className="mt-4 font-display text-[1.45rem] [font-weight:var(--fit-quote-weight,500)] leading-snug text-heading">
        <p>{quote}</p>
      </blockquote>
      {author || role ? (
        <figcaption className="mt-5">
          {author ? <span className="block font-bold text-heading">{author}</span> : null}
          {role ? <span className="fit-small block">{role}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}

// The main picture: wide and cropped to fill, at its own shape, or in a browser window's frame — its
// bar drawn, never written — for a screen of a site or an app.
function Main({ picture, alt, pictures }) {
  if (!picture) return null
  const img = (className) => <img src={picture.url} alt={alt} width={picture.width} height={picture.height} fetchPriority="high" decoding="async" className={className} />
  if (pictures === 'photos') return <Photo image={picture} alt={alt} eager className="aspect-[16/10] sm:aspect-[21/9]" />
  if (pictures === 'browser') {
    return (
      <div className="overflow-clip rounded-[var(--fit-radius)] border border-border bg-card fit-shadow-lift">
        <div className="flex items-center gap-1.5 border-b border-border bg-muted px-4 py-3" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[color:color-mix(in_oklch,var(--subtle)_45%,transparent)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[color:color-mix(in_oklch,var(--subtle)_45%,transparent)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[color:color-mix(in_oklch,var(--subtle)_45%,transparent)]" />
          <span className="ml-3 h-5 w-full max-w-xs rounded-full bg-section" />
        </div>
        {img('block h-auto w-full')}
      </div>
    )
  }
  return img('block h-auto w-full rounded-[var(--fit-radius)] border border-border')
}

/**
 * One project in full: the `@std/project` record its key is given (components/records.js
 * `projectOf`) — on the page made for each project, the one its address names; anywhere else, the
 * one the section's own fetch names. Its kind of work (`category`), name, line (`tagline`) and
 * summary; who it was for (`client`), the role, when (`startDate`, `endDate`, `status`) and how long
 * (`duration`); its main picture (`image`), its story (`description`, Markdown, its headings from h2
 * under the page's own, in the theme's prose), what it achieved (`results`), what the client said
 * (`testimonial`), what was done (`tags`) and with what (`technologies`), where the finished work can
 * be seen (`url`) and its other pictures (`gallery`), each opening larger. A record's fields are
 * plain text, drawn as text; the names over its parts are the `labels` block. With no project, it
 * draws nothing.
 *
 * The way back leads to the page above, by its name (utils/anchors.js `wayBack`).
 */
export default function Project({ content, params, block }) {
  const { website } = useWebsite()
  const locale = website?.getActiveLocale?.()
  const labels = words(content, LABELS)
  const project = projectOf(content.data?.project)
  if (!content.data?.project || !project.title) return block?.dataLoading ? <div className="min-h-[30rem]" /> : null

  const { title } = project
  const layout = params.layout === 'open' ? 'open' : 'aside'
  const pictures = ['photos', 'whole', 'browser'].includes(params.pictures) ? params.pictures : 'photos'
  const back = wayBack(block)

  const main = project.image
  const { gallery, results, story, testimonial: said } = project
  const facts = factsOf(project, locale, labels)
  const scope = project.tags
  const tools = project.technologies

  const details = facts.length > 0 || scope.length > 0 || tools.length > 0 || Boolean(project.url && labels.visit)
  const detailParts = details ? (
    <>
      <Facts facts={facts} pairs />
      <Chips name={labels.scope} items={scope} />
      <Chips name={labels.tools} items={tools} />
      <Visit project={project} labels={labels} />
    </>
  ) : null
  const more = (
    <Pictures pictures={gallery} title={labels.gallery} alt={(n) => fill(labels.picture, { title, n })} whole={pictures !== 'photos'} className="mt-16 lg:mt-20" />
  )

  if (layout === 'open') {
    return (
      <article className="fit-wrap">
        <BackLink to={back} />
        <header className={`grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16 ${back ? 'mt-6' : ''}`}>
          <Title project={project} />
          {details ? <div className="flex flex-col items-start gap-7 border-t border-border pt-8 lg:border-t-0 lg:pt-0">{detailParts}</div> : null}
        </header>
        {main ? <div className="mt-12"><Main picture={main} alt={main.alt || title} pictures={pictures} /></div> : null}
        {results.length ? (
          <div className="fit-panel fit-edge mt-12 px-6 py-8 sm:px-10">
            <Results results={results} labels={labels} band />
          </div>
        ) : null}
        {story || said ? (
          <div className={`mt-14 grid items-start gap-12 ${story && said ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16' : ''}`}>
            <LongText value={story} markdown />
            <Said testimonial={said} className={`max-w-2xl ${story ? STICKY : ''}`} />
          </div>
        ) : null}
        {more}
      </article>
    )
  }

  // The facts and figures in a panel beside the story. The panel is the grid's own item, so it has
  // the story's height to stick in.
  const reading = story || said
  const panel = results.length || details ? (
    <Panel sticky={Boolean(reading)}>
      <Results results={results} labels={labels} />
      {details ? <div className={`flex flex-col items-start gap-7 ${results.length ? 'border-t border-border pt-7' : ''}`}>{detailParts}</div> : null}
    </Panel>
  ) : null

  return (
    <article className="fit-wrap">
      <BackLink to={back} />
      <header className={`max-w-4xl ${back ? 'mt-6' : ''}`}>
        <Title project={project} />
      </header>
      {main ? <div className="mt-10"><Main picture={main} alt={main.alt || title} pictures={pictures} /></div> : null}
      {reading || panel ? (
        <div className={`mt-12 grid items-start gap-12 ${reading && panel ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16' : ''}`}>
          {reading ? (
            <div className="min-w-0">
              <LongText value={story} markdown />
              <Said testimonial={said} className={`max-w-2xl ${story ? 'mt-12' : ''}`} />
            </div>
          ) : null}
          {panel}
        </div>
      ) : null}
      {more}
    </article>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Project.className = 'fit-band-tight'

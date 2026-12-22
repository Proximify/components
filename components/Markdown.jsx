import { Fragment } from 'react'
import { Link } from '@uniweb/kit'

// A record's markdown field — a person's bio, an event's description, a project's story — drawn as
// elements, never as HTML. A `markdown` field reaches a section as the text its author wrote, so it
// is read here as Markdown reads it: a blank line starts a new paragraph, and a single line break is
// a space, so a bio written on wrapped lines stays one paragraph; a line that ends in a backslash or
// in two spaces breaks there. It draws headings, paragraphs, lists with bullets or numbers, quotes
// and rules, with **bold**, *italic* and [links](…) inside them. A link leads only to a web address,
// a page of the site, an email address or a phone number; any other shows as its words. Anything
// else, HTML included, shows as written.

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|\*[^*\s][^*]*\*)/g
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/
const SAFE = /^(https?:|mailto:|tel:|page:|\/|#)/i

const HEADING = /^(#{1,6})\s+(.+?)(?:\s+#+)?$/
const RULE = /^([-*_])(?:\s*\1){2,}$/
const BULLET = /^[-*+]\s+(.*)$/
const NUMBERED = /^(\d{1,9})[.)]\s+(.*)$/
const QUOTE = /^>\s?(.*)$/
// A line that ends in two spaces or a backslash breaks where it ends.
const BREAK = /(?: {2,}|\\)$/

function inline(text) {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    const link = LINK.exec(part)
    if (link) return SAFE.test(link[2]) ? <Link key={i} href={link[2]}>{link[1]}</Link> : <Fragment key={i}>{link[1]}</Fragment>
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>
    return <Fragment key={i}>{part}</Fragment>
  })
}

/**
 * The text as blocks, a line at a time: a heading or a rule is a line of its own; a list runs while
 * its items do, a line under an item continuing it and a blank line between two items keeping them
 * in one list; a quote runs while its lines start with `>`; a paragraph runs to the next blank line
 * or the next block that may interrupt it (a heading, a rule, a quote, a list with bullets, or one
 * numbered from 1, as in Markdown). Each line keeps whether it breaks where it ends (`br`).
 */
export function markdownBlocks(source) {
  const blocks = []
  let open = null // the paragraph, list or quote that lines are being added to
  let gap = false // a blank line since the open list's last line

  for (const raw of String(source ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    const br = BREAK.test(raw)
    const text = raw.trim().replace(/\\$/, '').trimEnd()
    if (!text) {
      if (open?.kind === 'list') gap = true
      else open = null
      continue
    }
    // Across a blank line a list goes on only with another of its own items.
    if (gap) {
      if (!(open.ordered ? NUMBERED : BULLET).test(text) || RULE.test(text)) open = null
      gap = false
    }

    let match = HEADING.exec(text)
    if (match) {
      blocks.push({ kind: 'heading', depth: match[1].length, text: match[2] })
      open = null
      continue
    }
    if (RULE.test(text)) {
      blocks.push({ kind: 'rule' })
      open = null
      continue
    }
    match = QUOTE.exec(text)
    if (match) {
      if (open?.kind !== 'quote') blocks.push((open = { kind: 'quote', paragraphs: [[]] }))
      const said = match[1].trim()
      // A line of `>` alone starts a new paragraph of the quote.
      if (!said) {
        if (open.paragraphs.at(-1).length) open.paragraphs.push([])
      } else open.paragraphs.at(-1).push({ text: said, br })
      continue
    }
    const bullet = BULLET.exec(text)
    const numbered = bullet ? null : NUMBERED.exec(text)
    // Numbers interrupt a paragraph only from 1, so a line such as "1984. The year we opened." goes on.
    if (bullet || (numbered && (open?.kind !== 'paragraph' || numbered[1] === '1'))) {
      const ordered = Boolean(numbered)
      if (open?.kind !== 'list' || open.ordered !== ordered) {
        blocks.push((open = { kind: 'list', ordered, start: ordered ? Number(numbered[1]) : 1, items: [] }))
      }
      open.items.push([{ text: (bullet ? bullet[1] : numbered[2]).trim(), br }])
      continue
    }

    // Text: it goes on with the item, the quote or the paragraph above it, else starts a paragraph.
    const line = { text, br }
    if (open?.kind === 'list') open.items.at(-1).push(line)
    else if (open?.kind === 'quote') open.paragraphs.at(-1).push(line)
    else if (open?.kind === 'paragraph') open.lines.push(line)
    else blocks.push((open = { kind: 'paragraph', lines: [line] }))
  }
  return blocks
    .map((block) => (block.kind === 'quote' ? { ...block, paragraphs: block.paragraphs.filter((lines) => lines.length) } : block))
    .filter((block) => block.kind !== 'quote' || block.paragraphs.length)
}

// A block's lines as one run of text: a single line break is a space, and a line that breaks where
// it ends is followed by a <br>, unless it is the last.
function Lines({ lines }) {
  return lines.map((line, i) => (
    <Fragment key={i}>
      {i ? (lines[i - 1].br ? <br /> : ' ') : null}
      {inline(line.text)}
    </Fragment>
  ))
}

const TITLE = 'fit-title mt-7 !text-[1.2rem] first:mt-0'
const SUBHEAD = 'mt-6 font-bold text-heading first:mt-0'
const QUOTED = 'border-l-2 border-[color:var(--link)] pl-4 italic [&>p+p]:mt-3'

/**
 * `level` is the heading level the text's largest headings take (a smaller one takes the next), so
 * they sit under the heading the section draws above the text: h4 under a person's or an event's
 * name. `plain` draws the elements bare, for a `prose` container that sets them (a project's story);
 * otherwise each block takes `paragraphClassName` and the headings and quotes the house's look.
 */
export default function Markdown({ text, className = '', paragraphClassName = '', level = 4, plain = false }) {
  const blocks = typeof text === 'string' ? markdownBlocks(text) : []
  if (!blocks.length) return null
  const depths = blocks.filter((block) => block.kind === 'heading').map((block) => block.depth)
  const top = depths.length ? Math.min(...depths) : 1
  const style = (name) => (plain ? undefined : name || undefined)

  return (
    <div className={plain ? className || undefined : `fit-rich ${className}`}>
      {blocks.map((block, b) => {
        switch (block.kind) {
          case 'heading': {
            const lower = block.depth > top
            const Heading = `h${Math.min(level + (lower ? 1 : 0), 6)}`
            return <Heading key={b} className={style(lower ? SUBHEAD : TITLE)}>{inline(block.text)}</Heading>
          }
          case 'rule':
            return <hr key={b} className={style(`border-border ${paragraphClassName}`)} />
          case 'list': {
            const List = block.ordered ? 'ol' : 'ul'
            return (
              <List key={b} className={style(paragraphClassName)} start={block.ordered && block.start !== 1 ? block.start : undefined}>
                {block.items.map((lines, i) => <li key={i}><Lines lines={lines} /></li>)}
              </List>
            )
          }
          case 'quote':
            return (
              <blockquote key={b} className={style(`${QUOTED} ${paragraphClassName}`)}>
                {block.paragraphs.map((lines, i) => <p key={i}><Lines lines={lines} /></p>)}
              </blockquote>
            )
          default:
            return <p key={b} className={style(paragraphClassName)}><Lines lines={block.lines} /></p>
        }
      })}
    </div>
  )
}

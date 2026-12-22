import { Prose, stripTags } from '@uniweb/kit'
import { textParts } from '../../components/Versions.jsx'
import { words } from '../../utils/words.js'
import Column from './Column.jsx'
import WithContents from './WithContents.jsx'
import LABELS from './labels.js'
import { textWithVersions } from '../../utils/content.js'

// Long text as its author wrote it, drawn by kit's Prose. The front desk hands the text to its
// arrangement: a reading column, in the middle of the page or on the left (`align`), a wide one
// (Column), or beside the list of its headings (WithContents). `parts` is what the foundation draws in the text its own way (components/Versions.jsx
// `textParts`).

// A section placed in the text, such as a Callout, sits at the text's width: the text sets what a
// section's band and width read, as a column of Columns does (styles.css § Page frame). Its headings
// take the standard's letter-spacing added to their own, as the library's do (styles.css § Type);
// their weights follow `type-weight` through kit's prose, from the kit whose prose reads
// `--prose-heading-weight` (@uniweb/kit/looks.css binds it).
const PROSE = 'prose-headings:font-display prose-headings:[text-transform:var(--fit-heading-case)] prose-headings:tracking-[calc(0.01em_+_var(--type-letters,0)_*_1em)] prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-xl [--text-4xl:calc(2.25rem*var(--type-headings,1))] [--text-3xl:calc(1.875rem*var(--type-headings,1))] [--text-xl:calc(1.25rem*var(--type-headings,1))] prose-img:rounded-[var(--fit-radius)] [--fit-band:0px] [--fit-width:none] [--fit-gutter:0px]'

// The text's own second-level headings, as the parser read them: the words the list of headings
// keeps to.
function ownHeadings(sequence) {
  return new Set(sequence.filter((element) => element?.type === 'heading' && element.level === 2 && element.attrs?.role !== 'pretitle').map((element) => stripTags(String(element.text ?? '')).trim()))
}

export default function Editorial({ content, block, params, parts }) {
  const labels = words(content, LABELS)
  // A text with a title, as the parser reads one: its opening heading, over the whole text rather than
  // the first of its parts. Set beside other sections in Columns, that title opens it as their headings
  // open theirs (styles.css § A titled text in a column).
  const className = content.title ? `${PROSE} fit-titled` : PROSE
  const prose = <Prose content={{ ...content, sequence: textWithVersions(content.sequence) }} block={block} size="lg" className={className} components={textParts(parts)} />
  // The list of headings needs at least two to list; with fewer, the text reads alone.
  if (params.layout === 'contents' && content.items.length >= 2) {
    return (
      <WithContents label={labels.contents} own={ownHeadings(content.sequence)}>
        {prose}
      </WithContents>
    )
  }
  return (
    <Column wide={params.layout === 'wide'} left={params.align === 'left'}>
      {prose}
    </Column>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Editorial.className = 'fit-band-tight'

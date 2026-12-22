import { P } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Collection from '../../components/Collection.jsx'
import Head from '../../components/Head.jsx'
import { checklistOf, firstPicture } from '../../utils/content.js'

// A set of cards the author writes, drawn by the collection worker (components/Collection.jsx): a
// numbered index of large words, lanes side by side, panels with their points, a board of grouped
// lists, picture cards with the heading over the picture, or documents and media to open.

// Each arrangement, as the collection draws it: its layout and the look it is drawn in, and where
// the section's action sits, beside the heading (`beside`) or under the cards.
const ARRANGEMENTS = {
  index: { layout: 'rows', look: 'index', beside: true },
  lanes: { layout: 'cards', look: 'lanes' },
  panels: { layout: 'cards', look: 'panels' },
  board: { layout: 'cards', look: 'board' },
  tiles: { layout: 'tiles', look: 'pictures' },
  documents: { layout: 'cards', look: 'documents' },
}

// An item as an entry: its small tag, heading and the line under it, its line or two, its points
// (a list, which the board draws as its grouped list), its picture or its icon, and where it leads.
function entryOf(item) {
  const points = checklistOf(item.lists[0])
  return {
    label: item.pretitle,
    name: item.title,
    subtitle: item.subtitle,
    line: item.paragraphs[0],
    lines: item.paragraphs.slice(0, 2),
    points,
    list: points,
    picture: firstPicture(item.images),
    icon: item.icons?.[0],
    link: item.links[0],
  }
}

export default function Cards({ content, params }) {
  const { layout, look, beside = false } = ARRANGEMENTS[params.layout] || ARRANGEMENTS.panels
  const action = content.links[0]
  return (
    <div className="fit-wrap">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs[0]} />
        {action && beside ? <Action link={action} kind="go" className="self-start lg:self-auto" /> : null}
      </div>
      <Collection layout={layout} look={look} entries={content.items.map(entryOf)} columns={params.columns} />
      {content.paragraphs[1] ? <P text={content.paragraphs[1]} className="fit-small mt-8 max-w-3xl" /> : null}
      {action && !beside ? <Action link={action} arrow className="mt-10" /> : null}
    </div>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Cards.className = 'fit-band'

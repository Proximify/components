import { CARDS } from './collection/cards.jsx'
import { LEADS } from './collection/lead.jsx'
import { ROWS } from './collection/rows.jsx'
import { TILES } from './collection/tiles.jsx'
import { COLS } from './collection/parts.jsx'

// A collection of entries — a section's records, or the entries an author wrote — drawn as cards,
// rows, tiles with the name over the picture, or one leading the rest. One copy, for every section
// that lists things: the cards an author writes, past work, products, services, articles, events,
// people and the areas a business serves.
//
// `layout` is the arrangement (cards, rows, tiles, lead). Each has one look every kind of entry
// takes (`card`, `row`, `tile`, `lead`, the one drawn when `look` names none); a kind of entry
// that needs more has a look of its own: an event its dates (`events`), a person their portrait and
// the ways to reach them (`people`, `portraits`), a printed menu its prices joined to the names by
// dots (`menu`); and the cards an author writes have arrangements no record takes (`lanes`, `panels`,
// `board`, `icons`, `index`, and `pictures`, drawn as the one tile). `columns` sets how many to a
// row on a wide screen (2, 3 or 4); `cols` hands a look column classes of its own.
//
// An entry is plain values, made by the section from what it lists (components/records.js reads a
// record, utils/content.js an author's item):
//   key       its key
//   href      where it leads: its own page, or a link
//   more      the words that say so, at its foot
//   picture   `{ url, alt, width, height }`
//   icon      an author's icon, or a record's by its name, for an entry with no picture
//   label     a small line over its name — a kind of work, what it is filed under — and `when`
//             after it: a year, a date and an author
//   name      its name
//   price     its price beside its name: a number, written in the site's currency by the section's
//             `price` (components/Price.jsx), or words as written; `unit`, what it buys
//   subtitle  a line under its name — who it was for, what an area gets
//   line      a line about it; `summary`, a longer one, where a look has room
//   tags      what is true of it
//   figures   what it achieved, `[{ figure, label }]`
//   facts     small facts at its foot, `[{ text, glyph, strong }]` — how long it takes, a price
//             written as words, how soon a crew gets there
//   book      a booking button, `{ href, word, id, nameId }`
// Its words are the author's (the parser's markup) or a record's, plainly marked (Say.jsx).

const LAYOUTS = { cards: CARDS, rows: ROWS, tiles: TILES, lead: LEADS }
const ONE = { cards: 'card', rows: 'row', tiles: 'tile', lead: 'lead' }

export default function Collection({ layout = 'cards', look, entries, columns, cols, ...rest }) {
  const Drawn = LAYOUTS[layout]?.[look || ONE[layout]]
  const all = Array.isArray(entries) ? entries : []
  if (!Drawn || (layout === 'lead' && !all.length)) return null
  return <Drawn entries={all} cols={cols ?? (COLS[columns] || COLS[3])} columns={columns} {...rest} />
}

export { COLS }

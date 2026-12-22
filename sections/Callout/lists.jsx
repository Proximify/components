import { Text } from '@uniweb/kit'

// The callout's list as small boxes or as tags; its checklist is the house's (components/Checklist).
// An entry is its words (`text`) and, in a box, a second, smaller line (`second`), the parser's words.

const BOXES = { 2: 'grid-cols-2', 3: 'grid-cols-2 sm:grid-cols-3', 4: 'grid-cols-2 lg:grid-cols-4' }

export function Boxes({ entries, columns }) {
  return (
    <ul className={`mt-7 grid gap-3 ${BOXES[columns] || BOXES[4]}`}>
      {entries.map((entry, i) => (
        <li key={i} className="flex flex-col items-center justify-center rounded-[var(--fit-radius-sm)] border border-border p-4 text-center">
          <Text as="p" text={entry.text} className="font-display text-[1.05rem] [font-weight:var(--fit-title-weight,600)] leading-tight tracking-[calc(0.02em*var(--fit-heading-tracking,1))] text-heading [text-transform:var(--fit-heading-case)]" />
          {entry.second ? <Text as="p" text={entry.second} className="fit-small mt-1 !text-[0.8rem]" /> : null}
        </li>
      ))}
    </ul>
  )
}

export function Tags({ entries }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {entries.map((entry, i) => (
        <li key={i} className="max-w-full">
          <Text as="span" text={entry.text} className="fit-tag fit-tag-soft !whitespace-normal" />
        </li>
      ))}
    </ul>
  )
}

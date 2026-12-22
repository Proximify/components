import { Text } from '@uniweb/kit'

// Words from one of two places, each drawn as it must be: the author's content — markup the parser
// wrote (bold, a link, an accent), which kit draws — or a record's field, plain text, drawn as text.
// A worker takes either for any of its words: `plain(value)` marks a record's, and `html={false}`
// marks a whole entry's at once. Empty words draw nothing, as kit's do.

/** A record's field, marked as plain text for a worker; empty, nothing. */
export const plain = (value) => {
  const words = value == null ? '' : String(value)
  return words.trim() ? { plain: words } : ''
}

/** Whether words were marked by `plain`. */
export const isPlain = (value) => Boolean(value && typeof value === 'object' && !Array.isArray(value) && 'plain' in value)

/** The words as text, whatever their source: for a screen reader's name, a key, a comparison. */
export const wordsOf = (value) => (isPlain(value) ? value.plain : value)

/** Words in an element of their own (`as`), drawn by their source. */
export default function Say({ text, html = true, as = 'p', ...rest }) {
  if (isPlain(text)) return <Text as={as} text={text.plain} html={false} {...rest} />
  return <Text as={as} text={text} html={html} {...rest} />
}

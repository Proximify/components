// An email address as words in a line: when it has to break, in a narrow column or on a phone, it
// breaks after its @, where a reader expects it to, before anywhere else. Anything else is as written.

/** An address's two halves, the @ ending the first, or the text whole when it has no such place to break. */
export function halves(text) {
  const words = String(text ?? '')
  const at = words.indexOf('@')
  if (at < 1 || at === words.length - 1) return [words]
  return [words.slice(0, at + 1), words.slice(at + 1)]
}

export default function Address({ text }) {
  const [first, rest] = halves(text)
  if (rest === undefined) return first
  return (
    <>
      {first}
      <wbr />
      {rest}
    </>
  )
}

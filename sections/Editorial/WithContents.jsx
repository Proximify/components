import { useHeadings } from '@uniweb/kit'

// The text beside the list of its headings, which stays in view as the page scrolls and marks the
// heading being read. The list names the second-level headings of the page that are this text's
// own (`own`, their words), so two such texts on one page each list their own; with fewer than two,
// it lists none.
function Contents({ label, own }) {
  const { headings, activeId, scrollTo } = useHeadings()
  const level2 = headings.filter((h) => h.level === 2)
  const mine = level2.filter((h) => own.has(String(h.text).trim()))
  const top = mine.length ? mine : level2
  if (top.length < 2) return null
  return (
    <nav aria-label={label} className="hidden lg:block lg:sticky lg:top-[calc(var(--uw-sticky-top,0px)+2rem)] lg:self-start">
      <p className="fit-label mb-4">{label}</p>
      <ul className="space-y-1 border-l border-border">
        {top.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(event) => {
                event.preventDefault()
                scrollTo(h.id)
              }}
              className={`-ml-px block border-l-2 py-1.5 pl-4 text-[0.95rem] leading-snug ${h.id === activeId ? 'border-[color:var(--link)] text-link' : 'border-transparent text-body hover:text-heading'}`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/**
 * @param {string} label - the list's name, the section's word
 * @param {Set<string>} own - the words of the text's own second-level headings
 * @param {React.ReactNode} children - the text
 */
export default function WithContents({ label, own, children }) {
  // Below a laptop's width the text is the one column, which can be as narrow as the screen
  // (`grid-cols-1` is `minmax(0, 1fr)`), so a formula or a table wider than a phone scrolls in its own
  // box rather than widening the page.
  return (
    <div className="fit-wrap grid grid-cols-1 gap-12 lg:grid-cols-[15rem_minmax(0,46rem)] lg:gap-16">
      <Contents label={label} own={own} />
      {children}
    </div>
  )
}

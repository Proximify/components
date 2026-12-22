import Card from './Card.jsx'

// A highlighted note, as a section or placed in a text (an inset). The front desk reads its words,
// its list and its links, and hands them to the card (Card.jsx) with its colour and its width.

// An entry's second line: a line under it, or a smaller heading under it.
const second = (item) => item.paragraphs?.[0] || item.subtitle || ''

// The list: its entries written as headings, each with a smaller line under it; else written as a
// list, each entry its first line.
function entriesOf(content) {
  const items = content.items.filter((item) => item?.title)
  if (items.length) return items.map((item) => ({ text: item.title, second: second(item) }))
  return (content.lists[0] || []).map((entry) => ({ text: entry?.paragraphs?.[0] })).filter((entry) => entry.text)
}

export default function Callout({ content, params }) {
  const icon = content.icons[0]
  return (
    <Card
      tone={params.tone}
      label={content.pretitle}
      heading={content.title}
      subtitle={content.subtitle}
      paragraphs={content.paragraphs.slice(0, 3)}
      icon={icon}
      badge={Boolean(icon && (params.iconStyle === 'badge' || !content.title))}
      entries={entriesOf(content)}
      list={params.itemStyle}
      columns={params.columns}
      links={content.links.filter((link) => link?.href && link.label).slice(0, 2)}
      buttons={params.linkStyle === 'button'}
      reading={params.width === 'reading'}
    />
  )
}

// The section's band, on its wrapper (styles.css § Page frame). Placed in a text, it has none.
Callout.className = 'fit-band'

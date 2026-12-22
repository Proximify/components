// A section's own words — a button, a field's label, an empty state — are content. Each section
// type keeps its words in a labels.js beside it, in the foundation's language, declares them in
// meta.js with labelFields(), and an author overrides any of them in a `yaml:labels` block, which
// is also what a site translates. The runtime fills no default into a data block, so a section
// written without the block falls back to labels.js.
//
// The block is the section's own (`content.data.labels`) when it comes before the section's first
// item heading. One written after an item's heading is that item's, as every tagged block is
// (`uniweb guide content`), and the app shows it with that item, so it is not read here:
// `uniweb i18n words` names such a block and says to move it.
export function words(content, defaults) {
  const block = content?.data?.labels
  const given = {}
  if (block && typeof block === 'object') {
    for (const [key, text] of Object.entries(block)) {
      if (typeof text === 'string') given[key] = text
    }
  }
  return { ...defaults, ...given }
}

// Fill {name} slots in a label: fill('{n} places', { n: 8 }).
export function fill(text, values) {
  return String(text ?? '').replace(/\{(\w+)\}/g, (_, key) => (values[key] ?? ''))
}

// For meta.js: turn a labels.js into the inline field map that declares the `labels` data block,
// so the editor shows each word with its default.
export function labelFields(defaults) {
  return Object.fromEntries(Object.entries(defaults).map(([key, text]) => [key, { type: 'string', default: text }]))
}

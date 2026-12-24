// What a foundation's main.js may take from this library, so that each of its sites can adjust how the
// sections look in its theme.yml, and the app offers each setting:
//
//   import { vars as look, backgrounds } from '@proximify/components'
//
//   export const vars = { ...look }
//   export default { name: '@acme/classic', backgrounds }
//
// The defaults are plain: headings as written, no glow. A foundation gives its sites another start by
// writing its own default after the spread, and one that takes none of this is drawn as the defaults say
// (styles.css). Plain JavaScript with no imports: the build loads a foundation's main.js in Node.

export const vars = {
  'page-width': { default: '76rem', description: 'Widest column of content' },
  'page-gutter': { default: 'clamp(1.25rem, 5vw, 3rem)', description: 'Space at the left and right of the page' },
  'band-space': { default: 'clamp(3.5rem, 8vw, 7rem)', description: 'Space above and below the content of a section' },
  'header-height': { default: '4.5rem', description: 'Height of the bar at the top of every page' },

  // ─── House style ──────────────────────────────────────────────────────────────
  // The standard look variables (@uniweb/schemas/looks): numbers that a foundation's sizes are multiplied
  // by, where 1 leaves them as they are, or that are added to them, where 0 does. Their labels and
  // descriptions are the standard's English word for word, so an editor shows them in the author's
  // language (@uniweb/schemas/labels). `headings`, `glow`, `portraits` and `motion` are the library's.
  shape: {
    label: 'Corners',
    group: 'House style',
    type: 'select',
    options: ['0', '0.5', '1', '2'],
    default: '1',
    description: 'How round the corners of cards, pictures and buttons are, from square to round',
  },
  glow: {
    label: 'Glow',
    group: 'House style',
    type: 'select',
    options: ['0', '0.5', '1'],
    default: '0',
    description: 'How strongly the theme’s colours glow behind openings, bands and the footer: 0 not at all, 0.5 softly, 1 fully',
  },
  headings: {
    label: 'Heading capitals',
    group: 'House style',
    type: 'select',
    options: ['uppercase', 'none'],
    default: 'none',
    description: 'Whether headings are set in capitals: uppercase, or none to keep them as written',
  },
  'type-headings': {
    label: 'Heading size',
    group: 'House style',
    type: 'select',
    options: ['0.8', '1', '1.25'],
    default: '1',
    description: 'How large the headings are, from modest to dramatic',
  },
  'type-lines': {
    label: 'Line spacing',
    group: 'House style',
    type: 'select',
    options: ['0.9', '1', '1.12'],
    default: '1',
    description: 'How much room there is between lines of text, from tight to relaxed',
  },
  'type-weight': {
    label: 'Heading weight',
    group: 'House style',
    type: 'select',
    options: ['-100', '0', '100', '200'],
    default: '0',
    description: "How heavy the headings are, from lighter to heaviest. A step shows only if the headings' font has that weight",
  },
  'type-letters': {
    label: 'Heading letter spacing',
    group: 'House style',
    type: 'select',
    options: ['-0.025', '0', '0.025'],
    default: '0',
    description: 'How close together the letters of the large headings are, from tight to open',
  },
  depth: {
    label: 'Shadows',
    group: 'House style',
    type: 'select',
    options: ['0', '0.6', '1', '1.5'],
    default: '1',
    description: 'How strong the shadows are, from none to strong',
  },
  space: {
    label: 'Spacing',
    group: 'House style',
    type: 'select',
    options: ['0.75', '1', '1.33'],
    default: '1',
    description: 'How much room sections leave around their content, from compact to spacious',
  },
  portraits: {
    label: 'Portraits',
    group: 'House style',
    type: 'select',
    options: ['none', 'grayscale(1)', 'sepia(0.35)'],
    default: 'none',
    description: 'How photos of people are shown, on cards, beside quotes and on profiles: none as taken, grayscale(1) in black and white, sepia(0.35) warmed',
  },
  motion: {
    label: 'Motion',
    group: 'House style',
    type: 'select',
    options: ['1', '0'],
    default: '0',
    description: 'Whether the glow breathes slowly: 1 it does, 0 it stands still (it always stands still for a visitor who asks for less motion)',
  },
}

// The glow as a background an author may put behind any section (`background: glow`), beside the types
// that draw it themselves. It is as strong as the site's `glow`, and shows on a site that has none
// (styles.css, § The glow).
export const backgrounds = {
  glow: { label: 'Glow', className: 'fit-glow fit-glow-named' },
  'glow-right': { label: 'Glow from the right', className: 'fit-glow fit-glow-right fit-glow-named' },
  'glow-floor': { label: 'Glow rising from below', className: 'fit-glow fit-glow-floor fit-glow-named' },
}

export default {
  title: 'Callout',
  family: 'callout',
  description:
    'A highlighted note beside or within the page’s text — what to bring to a first visit, a deadline, a warning — on a card: a heading, a line or two, a list as a checklist, small boxes or tags, an icon and a link or two. On a card in the page’s colours, in amber for something important, or in red for something urgent. As a section, as wide as the page or the column it sits in, or as wide as a reading column, between two parts of a long text. It can also be placed inside a long text, at the width of its column.',

  // Offered as a section, and as an inset placed in another section's text. In markdown, a block
  // inset holds its content and takes its settings beside its name:
  //   ```@Callout{tone=important}
  //   ## What to bring
  //   - Photo ID
  //   ```
  section: true,
  inset: true,

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    subtitle: 'A line under it [0-1]',
    paragraphs: 'The note, a line or a few [0-3]',
    icons: 'An icon [0-1]',
    links: 'A link or two [0-2]',
    items: {
      label: 'The list [0-12]',
      hint: 'Each entry a few words; an entry of the checklist or a box can have a second, smaller line.',
      content: { title: 'The entry', paragraphs: 'A second, smaller line [0-1]' },
    },
    lists: 'Or the list as a list you write, each entry a few words, when it has no entries as headings [0-1]',
  },

  params: {
    itemStyle: {
      type: 'select',
      label: 'The list as',
      options: [
        { value: 'checklist', label: 'A checklist' },
        { value: 'boxes', label: 'Small boxes' },
        { value: 'tags', label: 'Tags' },
      ],
      default: 'checklist',
    },
    columns: {
      type: 'select',
      label: 'Boxes per row',
      options: [
        { value: '2', label: 'Two' },
        { value: '3', label: 'Three' },
        { value: '4', label: 'Four' },
      ],
      default: '4',
      condition: { itemStyle: 'boxes' },
    },
    iconStyle: {
      type: 'select',
      label: 'Icon',
      options: [
        { value: 'inline', label: 'Beside the heading' },
        { value: 'badge', label: 'Above it, on a tile' },
      ],
      default: 'inline',
    },
    linkStyle: {
      type: 'select',
      label: 'Links as',
      options: [
        { value: 'arrow', label: 'Links with an arrow' },
        { value: 'button', label: 'A button, then a link' },
      ],
      default: 'arrow',
    },
    tone: {
      type: 'select',
      label: 'Colour',
      options: [
        { value: 'plain', label: 'A card in the page’s colours' },
        { value: 'important', label: 'Amber, for something important' },
        { value: 'urgent', label: 'Red, for something urgent' },
      ],
      default: 'plain',
    },
    width: {
      type: 'select',
      label: 'Width',
      options: [
        { value: 'page', label: 'As wide as the page, or the column it sits in' },
        { value: 'reading', label: 'As wide as a reading column, centred' },
      ],
      default: 'page',
    },
  },

  presets: {
    default: { label: 'A checklist', params: { itemStyle: 'checklist' } },
    boxes: { label: 'Small boxes', params: { itemStyle: 'boxes', iconStyle: 'badge', columns: '4' } },
    tags: { label: 'Tags', params: { itemStyle: 'tags' } },
    note: { label: 'A note within a text', params: { width: 'reading' } },
    warning: { label: 'A warning', params: { tone: 'important', width: 'reading' } },
  },
}

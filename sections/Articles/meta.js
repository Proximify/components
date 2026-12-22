import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Articles',
  family: 'card-grid',
  description:
    'Your news and articles, in the order their query puts them, then any written in the section: each with its picture, the label it is filed under, its date and author, and a line, leading to its own page. A lead story with the rest beside it, a grid of cards with their pictures, a plain list, or a line for each with its date, for news written in a sentence. Buttons can let visitors show the articles about one topic at a time. With nothing to show, it says that nothing is published yet, or shows nothing when those words are left empty.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading',
    paragraphs: 'An introduction [0-1]',
    links: 'A link to every article [0-1]',
    items: {
      label: 'Articles written here, shown after those you keep [0-24]',
      content: {
        pretitle: 'What it is filed under [0-1]',
        title: 'Its title; as a dated line, the line itself, which can hold its own links',
        subtitle: 'Its date and author, as you write them [0-1]',
        paragraphs: 'A line from it [0-1]',
        images: 'Its picture [0-1]',
        links: 'Where it leads, such as the article itself [0-1]',
      },
    },
  },

  data: {
    articles: '@std/article',
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'lead', label: 'A lead story, the rest beside it' },
        { value: 'cards', label: 'Cards with their pictures' },
        { value: 'list', label: 'A plain list' },
        { value: 'lines', label: 'A line for each, with its date' },
      ],
      default: 'lead',
    },
    columns: {
      type: 'select',
      label: 'Cards to a row',
      options: [
        { value: '2', label: 'Two' },
        { value: '3', label: 'Three' },
        { value: '4', label: 'Four' },
      ],
      default: '3',
      condition: { layout: 'cards' },
    },
    filter: {
      type: 'boolean',
      label: 'Let visitors choose a topic',
      description: 'A row of buttons above the articles, one for each topic they are tagged with (a written one, what it is filed under), when there is more than one.',
      default: false,
    },
  },

  presets: {
    default: { label: 'Lead story', params: { layout: 'lead' } },
    cards: { label: 'Cards with pictures', params: { layout: 'cards' } },
    list: { label: 'Plain list', params: { layout: 'list' } },
    lines: { label: 'Dated lines', params: { layout: 'lines' } },
  },
}

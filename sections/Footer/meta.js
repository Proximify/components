import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Footer',
  family: 'footer',
  area: 'footer',
  description:
    'The foot of every page: your name or a closing line, a line about you, columns of links — the ones you write, or your pages — your contact details in a column, your profiles as their icons, your legal pages, a copyright line, a sign-up form when your site takes submissions, and a language switch. As a closing band, it opens with a large line and a button. It can also keep your main action, such as Book a visit or Call us, at the foot of a phone’s screen.',

  content: {
    pretitle: 'A small label above the closing line [0-1]',
    title: 'Your name, or a closing line [0-1]',
    images: 'Logo, and its version for a dark place if it has one: right after it, marked {role=dark}, or the two marked {role=logo-light} and {role=logo-dark} [0-1]',
    paragraphs: 'A line about you, then the small print — your copyright line [1-4]',
    items: {
      label: 'Columns: each a heading, then the lines and links under it [0-4]',
      content: {
        title: 'The column’s heading',
        paragraphs: 'Lines that are not links, such as an address [0-3]',
        links: 'The column’s links [0-8]',
      },
    },
    lists: 'Columns written as a list instead: each top entry a column’s title, its entries the links or lines under it, whose words are not translated yet — in a site with several languages, write columns as headings [0-1]',
    links: 'Your legal pages, and your profiles, which show as their icons. The first link that is not a profile is your main action wherever the footer shows one: the closing band’s button, and the phone action bar [0-8]',
  },

  data: {
    // A sign-up form, drawn when the site takes submissions.
    form: '@std/form',
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'columns', label: 'Columns of links' },
        { value: 'band', label: 'A closing band above the columns' },
        { value: 'row', label: 'A single row' },
      ],
      default: 'columns',
    },
    actionBar: {
      type: 'boolean',
      label: 'Phone action bar',
      description: 'Keeps your main action, the first of the footer’s links that is not a profile, at the foot of a phone’s screen as a button.',
      default: false,
    },
    formId: {
      type: 'string',
      label: 'Form name',
      description: 'How sign-ups from this form are labelled when they arrive, such as newsletter.',
      default: '',
    },
  },

  presets: {
    default: { label: 'Columns of links', params: { layout: 'columns' } },
    band: { label: 'Closing band and columns', params: { layout: 'band' } },
    row: { label: 'A single row', params: { layout: 'row' } },
  },
}

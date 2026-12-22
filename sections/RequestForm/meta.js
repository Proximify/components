import KEYS from './keys.js'
import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Request Form',
  family: 'contact',
  description:
    'A form you design, to ask for anything you take requests for: a booking, a table, a quote, a question, an application. Beside its reason or under it, on a card if you like, the fields one or two to a row, its button and its thank-you message in your words. Until you design the fields, it asks for a name, an email and a message. With it go your points, the ways to reach you, and your profiles as their icons. To make it a request about one of your people, places or services — “With Camille”, “At Harbourfront” — choose that person, place or service for the section; on one’s own page, choose the one the page is about. Its name goes with what is sent. Your site decides where it is sent; where it takes no submissions, the form is left out and the rest stands on its own, or nothing is drawn when the section holds no points, no ways to reach you and no links.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading',
    paragraphs: 'Why to write, and what happens next [0-3]',
    lists: 'Points, or your contact details — an address, a phone, hours [0-1]',
    items: {
      label: 'Ways to reach you [0-4]',
      hint: 'Shown with the reason, and on their own where the site takes no submissions',
      content: {
        title: 'What it is, such as Call or Email',
        links: 'A phone number or an email address [0-2]',
        paragraphs: 'A line, such as when you answer [0-2]',
      },
    },
    links: 'Another way to reach you, and your profiles, which show as their icons [0-4]',
  },

  data: {
    // The fields, designed by the author: a `yaml:form` block.
    form: '@std/form',
    // What a request is about, when the section's own fetch names it.
    ...KEYS,
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'beside', label: 'The form beside its reason' },
        { value: 'stacked', label: 'The form under its reason' },
      ],
      default: 'beside',
    },
    align: {
      type: 'select',
      label: 'Where the words and the form sit',
      options: [
        { value: 'left', label: 'On the left' },
        { value: 'center', label: 'Centred' },
      ],
      default: 'left',
      condition: { layout: 'stacked' },
    },
    look: {
      type: 'select',
      label: 'What the form sits on',
      options: [
        { value: 'panel', label: 'A card' },
        { value: 'plain', label: 'The section' },
      ],
      default: 'panel',
    },
    columns: {
      type: 'select',
      label: 'Fields in a row',
      description: 'On a wide screen. A long answer always takes the whole row.',
      options: [
        { value: '1', label: 'One' },
        { value: '2', label: 'Two' },
      ],
      default: '2',
    },
    formId: {
      type: 'string',
      label: 'Form name',
      description: 'How what this form sends is labelled when it arrives, such as booking, quote or careers.',
      default: '',
    },
  },

  presets: {
    default: { label: 'The form beside its reason', params: { layout: 'beside' } },
    stacked: { label: 'The form under its reason, centred', params: { layout: 'stacked', align: 'center' } },
    short: { label: 'A short form under its heading', params: { layout: 'stacked', align: 'left', look: 'plain', columns: '1' } },
  },
}

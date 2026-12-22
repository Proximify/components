import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Plans',
  family: 'pricing',
  description:
    'Your plans or packages side by side, each a name, its price and a line under it such as how often, a line about it, what it includes and its button. As cards, or as a table that ticks what each includes. Give one plan a label above its name, such as Most chosen, and it is the one that stands out, its button the main one.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    paragraphs: 'An introduction, then a note under the plans [0-2]',
    links: 'An action under the plans [0-1]',
    items: {
      label: 'Plans [1-4]',
      content: {
        pretitle: 'A label above its name, such as Most chosen, which makes it the plan that stands out [0-1]',
        title: 'Plan name',
        subtitle: 'Its price, then a line under it such as how often [1-2]',
        paragraphs: 'A line about it [0-1]',
        lists: 'What it includes, one thing a line [0-1]',
        links: 'Its button [0-1]',
      },
    },
  },

  // What a screen reader hears for a tick or a dash in the table.
  data: { labels: labelFields(LABELS) },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      description: 'In the table, each thing a plan includes is a row, ticked under every plan that lists it in the same words.',
      options: [
        { value: 'cards', label: 'Cards side by side' },
        { value: 'table', label: 'A table that compares what each includes' },
      ],
      default: 'cards',
    },
    align: {
      type: 'select',
      label: 'Heading',
      options: [
        { value: 'center', label: 'Centred' },
        { value: 'left', label: 'On the left' },
      ],
      default: 'center',
    },
  },

  presets: {
    default: { label: 'Cards', params: { layout: 'cards', align: 'center' } },
    table: { label: 'A table that compares them', params: { layout: 'table', align: 'center' } },
  },
}

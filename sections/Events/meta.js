import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Events',
  family: 'schedule',
  description:
    'Your events from their records — workshops, open days, talks, launches — then any written in the section: each with its dates and times — on the event’s own clock, in its time zone, so every visitor reads the same — where it happens, its price, how many places and its picture, and the section’s link to ask for a place. An event with a page of its own on your site leads to it, and one without, to where its record says to register. Those still to come lead; the most recent one that has happened stays below. With none to come, a short form asks to be told first, when your site takes submissions. As cards with their pictures, or as a dated list.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading',
    paragraphs: 'An introduction [0-1]',
    links: 'How to ask for a place, shown on each event to come [0-1]',
    items: {
      label: 'Events written here, each one to come, shown after those you keep [0-12]',
      content: {
        pretitle: 'What kind of event it is [0-1]',
        title: 'Its name',
        subtitle: 'Its dates, then its times, a line each, as you write them [0-2]',
        paragraphs: 'A line about it [0-1]',
        images: 'Its picture [0-1]',
        lists: 'What to know: where it is held, its price, how many places [0-1]',
        links: 'Where it leads, such as its own page [0-1]',
      },
    },
  },

  data: {
    events: '@std/event',
    form: '@std/form',
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'cards', label: 'Cards with their pictures' },
        { value: 'list', label: 'A dated list' },
      ],
      default: 'cards',
    },
    past: {
      type: 'boolean',
      label: 'The most recent past event',
      description: 'Keeps the last one that happened below the ones to come, as a record of what they are like.',
      default: true,
    },
    formId: {
      type: 'string',
      label: 'Form name',
      description: 'How sign-ups from the “tell me first” form are labelled when they arrive.',
      default: '',
    },
  },

  presets: {
    default: { label: 'Cards', params: { layout: 'cards' } },
    list: { label: 'Dated list', params: { layout: 'list' } },
  },
}

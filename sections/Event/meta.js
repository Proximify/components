import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Event',
  family: 'detail',
  description:
    'One event in full, from your events: its kind, its name, its dates and a line about it, its price, when it starts and ends on its own clock — in its time zone, so every visitor reads the same — where it is held or that it is online, how many places it has and until when to ask for one, who organizes it, its picture and its description as you write it, with a button to register when its record says where. An event cancelled, postponed or past says so. With the way back to the page above, by that page’s name. The facts in a panel beside the description, or beside the name and picture. On the page made for each event it shows the one the page is for; anywhere else, the one you choose for the section. A closing section after it asks for the next step, such as asking for a place. On an event’s own page it comes first, and a call to action to take part follows.',

  data: {
    // The event the section is given.
    event: { schema: '@std/event', single: true },
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'aside', label: 'The facts in a panel beside the description' },
        { value: 'open', label: 'The facts beside the name and picture' },
      ],
      default: 'aside',
    },
  },

  presets: {
    default: { label: 'A panel beside the description', params: { layout: 'aside' } },
    open: { label: 'The facts beside the picture', params: { layout: 'open' } },
  },
}

import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Tabs',
  family: 'tabs',
  description:
    'Parts of a long page under tabs — a menu’s courses, a price list’s groups, a guide’s chapters — each part a section you put inside this one, its tab named by its heading. Every part one under another, under a bar of tabs that stays in view as the page scrolls and marks the part being read; or one part at a time, the one whose tab is chosen. On a phone the tabs scroll sideways.',

  // The parts are the sections nested in it, in their order.
  children: {
    label: 'The parts',
    hint: 'Each section inside is a part, and its heading names its tab.',
  },

  // Its tabs are its parts' headings, so it has no content of its own but its words.
  content: {},

  data: {
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'stacked', label: 'Every part, one under another, the tabs staying in view' },
        { value: 'single', label: 'One part at a time' },
      ],
      default: 'stacked',
    },
    mark: {
      type: 'select',
      label: 'The tab of the part in view',
      options: [
        { value: 'tabs', label: 'On a tab in your brand colour' },
        { value: 'underline', label: 'Underlined' },
      ],
      default: 'tabs',
    },
    align: {
      type: 'select',
      label: 'Where the tabs sit',
      options: [
        { value: 'center', label: 'Centred' },
        { value: 'left', label: 'On the left' },
      ],
      default: 'center',
    },
  },

  presets: {
    default: { label: 'Every part, tabs centred', params: { layout: 'stacked', mark: 'tabs', align: 'center' } },
    underline: { label: 'Every part, underlined tabs on the left', params: { layout: 'stacked', mark: 'underline', align: 'left' } },
    single: { label: 'One part at a time', params: { layout: 'single', mark: 'tabs', align: 'center' } },
  },
}

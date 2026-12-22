import { BAR_HEIGHT } from './height.js'
import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Notice',
  family: 'announcement',
  // A notice belongs above the header: the editor offers it in the header area.
  area: 'header',
  description:
    'A short notice across the top of every page, above the header — new opening hours, a move, a holiday closing — with an icon and up to two links as small buttons. In your main colour, in amber for something important, or in red for something urgent; the notice and its links centred, or the notice on the left and its links on the right. On a phone the notice takes up to two lines and leads where its first link goes. Give it a last day, and a time if you like, and it stops showing after them on its own. A visitor can close it, and it stays closed for them until its words change. Put it first in the header area.',

  // Its height before the browser measures it, so an opening section that lies under the header
  // leaves room for the bar too. The bar is drawn at this height.
  height: BAR_HEIGHT,
  // It paints its own band, in its colour.
  background: 'self',

  content: {
    icons: 'An icon before the notice, from a tablet up [0-1]',
    title: 'The notice [1]',
    links: 'Links, shown as small buttons [0-2]',
  },

  data: {
    labels: labelFields(LABELS),
  },

  params: {
    tone: {
      type: 'select',
      label: 'Colour',
      options: [
        { value: 'brand', label: 'Your main colour' },
        { value: 'important', label: 'Amber, for something important' },
        { value: 'urgent', label: 'Red, for something urgent' },
      ],
      default: 'brand',
    },
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'center', label: 'The notice and its links centred' },
        { value: 'spread', label: 'The notice on the left, its links on the right' },
      ],
      default: 'center',
    },
    until: {
      type: 'string',
      label: 'Shown until',
      description: 'The last day it shows, as 2026-11-24, or a day and a time, as 2026-11-24 18:00. After that it no longer shows, on its own. Left empty, it shows until you take it away.',
      default: '',
    },
    timezone: {
      type: 'string',
      label: 'Your time zone',
      description: 'Such as America/Toronto, so the notice ends at that time on your clock for every visitor. Left empty, on each visitor’s own clock.',
      default: '',
    },
    closable: {
      type: 'boolean',
      label: 'Let visitors close it',
      description: 'A button at its end that closes it. A visitor who closes it doesn’t see it again until its words change.',
      default: true,
    },
  },

  presets: {
    default: { label: 'In your main colour', params: { tone: 'brand', layout: 'center' } },
    spread: { label: 'Notice left, links right', params: { tone: 'brand', layout: 'spread' } },
    important: { label: 'Amber, for something important', params: { tone: 'important', layout: 'center' } },
    urgent: { label: 'Red, for something urgent', params: { tone: 'urgent', layout: 'center' } },
  },
}

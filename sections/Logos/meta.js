import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Logos',
  family: 'logo-cloud',
  description:
    'The logos and credentials a visitor looks for. Logos of partners, clients, funders or press on their own, each named by its alt text and linking where you like; or marks that pair a logo or an icon with a name and a short line, such as a certification, a membership, an award or a guarantee. In a row, as a grid of boxes, or in a strip that moves slowly and stops when pointed at.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    paragraphs: 'A small label just above the logos, such as Trusted by [0-1]',
    images: 'Logos on their own, each named by its alt text, with a link if it has one, and after each, marked {role=dark}, its version for a dark place if it has one [0-12]',
    items: {
      label: 'Marks with words [0-12]',
      hint: 'Each shown after the logos on their own',
      content: {
        title: 'Its name, or a short claim [0-1]',
        paragraphs: 'A short line, such as a number or since when [0-1]',
        images: 'Its logo [0-1]',
        icons: 'An icon, when it has no logo [0-1]',
        links: 'Where to read more about it [0-1]',
      },
    },
  },

  // The moving strip's button that stops and starts it, for a screen reader.
  data: { labels: labelFields(LABELS) },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'row', label: 'In a row' },
        { value: 'grid', label: 'As a grid of boxes' },
        { value: 'moving', label: 'In a strip that moves slowly' },
      ],
      default: 'row',
    },
  },

  presets: {
    default: { label: 'In a row', params: { layout: 'row' } },
    grid: { label: 'As a grid of boxes', params: { layout: 'grid' } },
    moving: { label: 'A moving strip', params: { layout: 'moving' } },
  },
}

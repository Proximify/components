import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Gallery',
  family: 'gallery',
  description:
    'Pictures of your work, each with a caption and a line, opening larger when a visitor asks, with a video among them if you like. In an even grid, at mixed sizes, in a row that scrolls sideways, or as one large picture with the others under it to choose from. Give an entry two pictures of the same shot, the before and then the after, and it shows the work done, with a divider the visitor drags across.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    paragraphs: 'A line under the heading, then a note under the pictures [0-2]',
    links: 'An action under the pictures [0-1]',
    items: {
      label: 'Pictures [1+]',
      content: {
        media: { label: 'A picture or a video, or two pictures of the same shot: the before, then the after. A picture’s version for a dark place goes right after it, marked {role=dark}, and is not a picture of its own [1-2]', types: ['image', 'video'] },
        title: 'Caption [0-1]',
        paragraphs: 'A line about it [0-1]',
      },
    },
  },

  // The gallery's own words: the row's buttons, the corners of a before and after, and what a
  // screen reader hears for them.
  data: { labels: labelFields(LABELS) },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'grid', label: 'An even grid' },
        { value: 'mosaic', label: 'Mixed sizes' },
        { value: 'row', label: 'One row that scrolls sideways' },
        { value: 'feature', label: 'One large picture, the others under it' },
      ],
      default: 'grid',
    },
    columns: {
      type: 'select',
      label: 'Pictures per row',
      description: 'On a wide screen.',
      options: [
        { value: '1', label: 'One' },
        { value: '2', label: 'Two' },
        { value: '3', label: 'Three' },
        { value: '4', label: 'Four' },
      ],
      default: '3',
      condition: { layout: 'grid' },
    },
  },

  presets: {
    default: { label: 'An even grid', params: { layout: 'grid', columns: '3' } },
    mosaic: { label: 'Mixed sizes', params: { layout: 'mosaic' } },
    row: { label: 'A row that scrolls', params: { layout: 'row' } },
    feature: { label: 'One large picture', params: { layout: 'feature' } },
    pairs: { label: 'Before and after, two to a row', params: { layout: 'grid', columns: '2' } },
  },
}

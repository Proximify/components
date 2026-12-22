import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Testimonials',
  family: 'testimonials',
  description:
    'What people say about you: each quote with who said it, their role or where they are from, their picture and, when it has one, a rating of one to five stars. Your testimonial records show first, then the quotes you write in the section; with no quote to show, the section shows nothing. One large quote and the rest beside it — your heading above them, or, when it is a word or two, set large and faint behind the large quote — a grid, a row a visitor moves through one at a time, or the quotes beside a picture.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    paragraphs: 'An introduction, then a note under the quotes [0-2]',
    images: 'A picture beside the quotes [0-1]',
    // A quote's rating is a block inside it, which needs no `data:` declaration:
    //   ```yaml:rating
    //   5
    //   ```
    items: {
      label: 'Quotes written here, shown after those of your testimonial records [0-12]',
      content: {
        title: 'Who said it',
        subtitle: 'Their role, or where they are from [0-1]',
        paragraphs: 'What they said [1-3]',
        images: 'Their picture, or a logo [0-1]',
      },
    },
  },

  data: {
    quotes: '@std/testimonial',
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'grid', label: 'A grid of quotes' },
        { value: 'lead', label: 'One large quote, the rest beside it' },
        { value: 'slider', label: 'A row, one quote at a time' },
        { value: 'beside', label: 'The quotes beside a picture' },
      ],
      default: 'grid',
    },
    watermark: {
      type: 'boolean',
      label: 'Heading behind the large quote',
      description: 'Sets your heading large and faint behind the large quote, as a word such as your name or what you make, rather than above the quotes.',
      default: false,
      condition: { layout: 'lead' },
    },
  },

  presets: {
    default: { label: 'Grid of quotes', params: { layout: 'grid' } },
    lead: { label: 'One large quote', params: { layout: 'lead' } },
    word: { label: 'One large quote, a word behind it', params: { layout: 'lead', watermark: true } },
    slider: { label: 'One at a time', params: { layout: 'slider' } },
    beside: { label: 'Beside a picture', params: { layout: 'beside' } },
  },
}

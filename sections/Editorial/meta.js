import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Editorial',
  family: 'rich-text',
  description:
    'Long reading as you write it — policies, a story, a guide: headings, paragraphs, lists, links, quotes, pictures and tables. In a narrow reading column, in the middle of the page or on the left, in line with the sections around it; in a wide one; or beside the list of the page’s headings. It is the type of a section that names none.',

  content: {
    sequence: { label: 'Headings, paragraphs, lists, quotes, pictures and tables. A picture’s version for a dark place goes right after it, marked {role=dark}', placement: true },
  },

  data: {
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'narrow', label: 'A narrow reading column' },
        { value: 'wide', label: 'A wide column' },
        { value: 'contents', label: 'Beside the list of headings' },
      ],
      default: 'narrow',
    },
    // The reading column in the middle of the page, as a page of text alone reads; or on the left,
    // where the sections around it start, as on a page whose other sections open on the left.
    align: {
      type: 'select',
      label: 'Where the reading column sits',
      options: [
        { value: 'center', label: 'In the middle of the page' },
        { value: 'left', label: 'On the left, in line with the sections around it' },
      ],
      default: 'center',
    },
  },

  presets: {
    default: { label: 'Reading column', params: { layout: 'narrow' } },
    left: { label: 'Reading column on the left', params: { layout: 'narrow', align: 'left' } },
    wide: { label: 'Wide column', params: { layout: 'wide' } },
    contents: { label: 'With the list of headings', params: { layout: 'contents' } },
  },
}

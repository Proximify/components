import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Projects',
  family: 'card-grid',
  description:
    'Your past work, from the projects you keep, then any written in the section: a portfolio, a contractor’s finished jobs, a studio’s case studies. Each shows its picture, the kind of work, the year, who it was for, a line about it and what it achieved, and leads to its own page when your site gives projects one. As cards with the picture on top, as cards with the name over the picture, or as a list with the picture beside the words. Buttons can let visitors show one kind of work at a time. With nothing to show, it says there are no projects yet, or shows nothing when those words are left empty.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    paragraphs: 'An introduction [0-1]',
    links: 'A link to all your work [0-1]',
    items: {
      label: 'Projects written here, shown after those you keep [0-24]',
      content: {
        pretitle: 'The kind of work [0-1]',
        title: 'Its name',
        subtitle: 'Who it was for [0-1]',
        paragraphs: 'A line about it, then its summary, shown in the list [0-2]',
        images: 'Its picture [0-1]',
        links: 'Where it leads, such as its own page [0-1]',
      },
    },
  },

  data: {
    projects: '@std/project',
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'cards', label: 'Cards, the picture on top' },
        { value: 'tiles', label: 'Tiles, the name over the picture' },
        { value: 'list', label: 'A list, the picture beside the words' },
      ],
      default: 'cards',
    },
    columns: {
      type: 'select',
      label: 'Projects in a row',
      description: 'On a wide screen.',
      options: [
        { value: '2', label: 'Two' },
        { value: '3', label: 'Three' },
        { value: '4', label: 'Four' },
      ],
      default: '3',
      condition: { layout: { $in: ['cards', 'tiles'] } },
    },
    filter: {
      type: 'boolean',
      label: 'Let visitors choose a kind of work',
      description: 'A row of buttons above the projects, one for each kind of work they name, when they name more than one.',
      default: false,
    },
    showResults: {
      type: 'boolean',
      label: 'Show what each project achieved',
      description: 'The figures a project names, such as 40% more bookings: the first on a card, up to three in the list.',
      default: true,
      condition: { layout: { $in: ['cards', 'list'] } },
    },
    focus: {
      type: 'select',
      label: 'What to keep in view when the pictures are cropped',
      options: [
        { value: 'center', label: 'The middle' },
        { value: 'top', label: 'The top' },
        { value: 'bottom', label: 'The bottom' },
        { value: 'left', label: 'The left' },
        { value: 'right', label: 'The right' },
      ],
      default: 'center',
    },
  },

  // Each preset sets the params its arrangement reads, so choosing one never keeps a setting the
  // last one left (the buttons, say). Where the pictures are cropped stays the author's.
  presets: {
    default: { label: 'Cards, three to a row', params: { layout: 'cards', columns: '3', filter: false, showResults: true } },
    filter: { label: 'Cards, with a choice of the kind of work', params: { layout: 'cards', columns: '3', filter: true, showResults: true } },
    tiles: { label: 'Names over the pictures, two to a row', params: { layout: 'tiles', columns: '2', filter: false } },
    list: { label: 'A list, the picture beside the words', params: { layout: 'list', filter: false, showResults: true } },
  },
}

import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Team',
  family: 'team',
  description:
    'The people behind the place, each with a portrait, a name and a role, a line about them and how to reach them: those of your people records, in the order their query puts them — each leading to their own page when the site gives people one — then any written in the section. On cards, as a grid of portraits, one to a row beside their whole story, or by their names with no pictures, each with their role and line, such as a lab’s members or its alumni and where each went; the portraits tall, square or round. In groups by department if you like — names in groups read as a directory, each department beside its people — or with buttons that show one department at a time. A closing line and links invite a next step, such as booking: a card that fills the last row of people when it has room, otherwise the line and buttons under them. With no one to show, it says so in its words for that, or shows nothing when those are left empty.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    subtitle: 'A line under it [0-1]',
    paragraphs: 'An introduction, then a closing line, shown with the links [0-2]',
    links: 'Where to go next, such as booking: a card filling the last row of people when it has room, otherwise buttons under them [0-2]',
    items: {
      label: 'People written here, shown after those of your people records [0-24]',
      content: {
        pretitle: 'Their department, for groups [0-1]',
        title: 'Their name',
        subtitle: 'Their role [0-1]',
        paragraphs: 'A line about them, then the rest of their story, shown one to a row [0-4]',
        images: 'Their portrait [0-1]',
        links: 'How to reach them: an email, a phone, their profiles [0-4]',
      },
    },
  },

  data: {
    people: '@std/person',
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'cards', label: 'On cards' },
        { value: 'portraits', label: 'A grid of portraits' },
        { value: 'list', label: 'One to a row, beside their whole story' },
        { value: 'names', label: 'Names with no pictures' },
      ],
      default: 'cards',
    },
    picture: {
      type: 'select',
      label: 'Portraits',
      options: [
        { value: 'portrait', label: 'Tall' },
        { value: 'square', label: 'Square' },
        { value: 'round', label: 'Round' },
      ],
      default: 'portrait',
      condition: { layout: { $in: ['cards', 'portraits', 'list'] } },
    },
    columns: {
      type: 'select',
      label: 'People per row',
      options: [
        { value: '2', label: 'Two' },
        { value: '3', label: 'Three' },
        { value: '4', label: 'Four' },
      ],
      default: '3',
      condition: { layout: { $in: ['cards', 'portraits', 'names'] } },
    },
    groups: {
      type: 'boolean',
      label: 'In groups by department',
      description: 'Each department’s name over its people, or beside them for names, in the order the departments first appear.',
      default: false,
    },
    filter: {
      type: 'boolean',
      label: 'Let visitors choose a department',
      description: 'A row of buttons above the people, one for each department they are in, when there is more than one.',
      default: false,
    },
  },

  // Each preset sets every param its arrangement reads, so choosing one never keeps a setting the
  // last one left (groups, say).
  presets: {
    default: { label: 'Cards, three to a row', params: { layout: 'cards', picture: 'portrait', columns: '3', groups: false } },
    round: { label: 'Cards with round portraits, four to a row', params: { layout: 'cards', picture: 'round', columns: '4', groups: false } },
    portraits: { label: 'A grid of portraits, four to a row', params: { layout: 'portraits', picture: 'portrait', columns: '4', groups: false } },
    list: { label: 'One to a row, with their stories', params: { layout: 'list', picture: 'portrait', groups: false } },
    departments: { label: 'Cards in groups by department', params: { layout: 'cards', picture: 'portrait', columns: '3', groups: true } },
    names: { label: 'Names with no pictures, three to a row', params: { layout: 'names', columns: '3', groups: false } },
    directory: { label: 'A directory by department, names with no pictures', params: { layout: 'names', columns: '3', groups: true } },
  },
}

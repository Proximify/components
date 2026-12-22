import KEYS from './keys.js'
import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'
import { HOURS_FIELDS } from '../../utils/hours.js'

export default {
  title: 'Contact',
  family: 'contact',
  description:
    'Where you are and how to reach you: your address, phone, email and hours, in groups such as Address, Hours and Contact, each a heading with its lines and links. A phone, an email or a map link shows its icon, and a profile its platform’s. Give your week’s hours and it says whether you are open right now, on your own clock, and shows the week, today’s line marked. The details alone in columns, beside a map of your door, on a card over a map across the page, or under such a map; paste the map position from any map app, or a picture of your choice takes the map’s place. To show one of your locations instead — its address, how to get there, its phone, email and hours, and its place on the map, or that it is opening soon or closed — choose that location for the section; on a location’s own page, choose the location the page is about.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    subtitle: 'A second line, under it [0-1]',
    paragraphs: 'A sentence under the heading [0-1]',
    images: 'A picture in place of the map, when there is no map position [0-1]',
    links: 'Links under the details, such as directions; your profiles show as their icons [0-6]',
    items: {
      label: 'Groups, such as Address, Hours and Contact. Details that need no headings can be one list under the opening instead [1-6]',
      content: {
        title: 'The group’s heading',
        icons: 'An icon beside it [0-1]',
        paragraphs: 'Lines, such as an address or your hours [0-4]',
        links: 'Ways to reach you: a phone, an email or directions, each with its icon; a profile shows as its icon [0-6]',
      },
    },
  },

  data: {
    // One location, whole, in place of the groups, the hours and the map position written here:
    // when the section's own fetch names it.
    ...KEYS,
    // A `yaml:hours` block: the week, written once, for "open now" and for the week's lines.
    hours: HOURS_FIELDS,
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'alone', label: 'The details alone, in columns' },
        { value: 'beside', label: 'The details beside the map' },
        { value: 'over', label: 'The map across the page, the details on a card over it' },
        { value: 'stacked', label: 'The map across the page, the details under it' },
      ],
      default: 'alone',
    },
    columns: {
      type: 'select',
      label: 'Columns of the details',
      options: [
        { value: '1', label: 'One' },
        { value: '2', label: 'Two' },
        { value: '3', label: 'Three' },
        { value: '4', label: 'Four' },
      ],
      default: '3',
      condition: { layout: 'alone' },
    },
    side: {
      type: 'select',
      label: 'Where the map sits',
      description: 'Over the map, the details sit on the other side.',
      options: [
        { value: 'right', label: 'On the right' },
        { value: 'left', label: 'On the left' },
      ],
      default: 'right',
      condition: { layout: { $in: ['beside', 'over'] } },
    },
    look: {
      type: 'select',
      label: 'What the details sit on',
      description: 'Over the map, the details are always on a card.',
      options: [
        { value: 'plain', label: 'The section' },
        { value: 'panel', label: 'A card' },
        { value: 'dark', label: 'A card in your dark colours, the page around it' },
      ],
      default: 'plain',
      condition: { layout: { $in: ['alone', 'beside', 'over'] } },
    },
    coordinates: {
      type: 'string',
      label: 'Map position',
      description: 'Latitude and longitude, such as 51.5205, -0.1537. In most map apps, right-click your door and copy the numbers. A location shown here brings its own.',
      default: '',
      condition: { layout: { $in: ['beside', 'over', 'stacked'] } },
    },
    zoom: {
      type: 'select',
      label: 'Map area',
      options: [
        { value: 'street', label: 'The street' },
        { value: 'area', label: 'The neighbourhood' },
        { value: 'city', label: 'The city' },
      ],
      default: 'street',
      condition: { layout: { $in: ['beside', 'over', 'stacked'] } },
    },
    grayscale: {
      type: 'boolean',
      label: 'Black-and-white map',
      description: 'The colour comes back when a visitor points at it.',
      default: false,
      condition: { layout: { $in: ['beside', 'over', 'stacked'] } },
    },
  },

  presets: {
    default: { label: 'The details in three columns', params: { layout: 'alone', columns: '3' } },
    stacked: { label: 'The details in one column', params: { layout: 'alone', columns: '1' } },
    panel: { label: 'The details on a card', params: { layout: 'alone', columns: '3', look: 'panel' } },
    map: { label: 'The details beside the map', params: { layout: 'beside', side: 'right', look: 'plain' } },
    mapLeft: { label: 'The map on the left, in black and white', params: { layout: 'beside', side: 'left', grayscale: true } },
    island: { label: 'On a card in your dark colours', params: { layout: 'beside', look: 'dark' } },
    over: { label: 'The details on a card over the map', params: { layout: 'over', side: 'right' } },
    stacked: { label: 'The map across the page, the details under it', params: { layout: 'stacked' } },
  },
}

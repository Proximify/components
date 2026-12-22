export default {
  title: 'Points',
  family: 'features',
  description:
    'What sets you apart, in a few points: each a heading and a line, with an icon, a picture, points under it or a link as you write them. As a numbered list beside a picture, a grid of points with their icons, rows that alternate each point’s picture from side to side, a numbered index beside the heading, or a grid of points with neither icon nor number, such as a few questions under an opening.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    paragraphs: 'An introduction, then a note under the points [0-2]',
    links: 'Where to read more [0-1]',
    images: 'A picture beside the numbered list [0-1]',
    items: {
      label: 'Points [2-6]',
      content: {
        pretitle: 'A small label above it, such as a year or a kind: in alternating rows, in place of its number [0-1]',
        title: 'The point',
        paragraphs: 'What it means [0-2]',
        icons: 'An icon, for the grid [0-1]',
        images: 'A picture, for alternating rows [0-1]',
        lists: 'Points under it [0-1]',
        links: 'Where it leads [0-1]',
      },
    },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'numbered', label: 'A numbered list beside a picture' },
        { value: 'grid', label: 'A grid of points with their icons' },
        { value: 'alternating', label: 'Rows that alternate each picture' },
        { value: 'index', label: 'A numbered index beside the heading' },
        { value: 'plain', label: 'A grid of points with no mark' },
      ],
      default: 'numbered',
    },
    side: {
      type: 'select',
      label: 'Where the picture sits',
      description: 'For alternating rows, where the first picture sits.',
      options: [
        { value: 'right', label: 'On the right' },
        { value: 'left', label: 'On the left' },
      ],
      default: 'right',
      condition: { layout: { $in: ['numbered', 'alternating'] } },
    },
    columns: {
      type: 'select',
      label: 'Columns of the grid',
      options: [
        { value: '2', label: 'Two' },
        { value: '3', label: 'Three' },
        { value: '4', label: 'Four' },
      ],
      default: '3',
      condition: { layout: { $in: ['grid', 'plain'] } },
    },
  },

  presets: {
    default: { label: 'Numbered beside a picture', params: { layout: 'numbered', side: 'right' } },
    grid: { label: 'Grid with icons', params: { layout: 'grid', columns: '3' } },
    alternating: { label: 'Alternating rows', params: { layout: 'alternating' } },
    index: { label: 'Numbered index', params: { layout: 'index' } },
    plain: { label: 'Grid with no marks', params: { layout: 'plain', columns: '3' } },
  },
}

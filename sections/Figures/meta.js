export default {
  title: 'Figures',
  family: 'stats',
  description:
    'A few numbers that make your case — how many years, how many people, how fast you answer — each a figure, what it counts and a line about it, with an icon if you like. In a row, in a grid of cards, beside a picture, between two rules as in a ledger, or as bars to compare them, where a share such as 38% fills that much of its bar and any other number its part of the largest; set large, with a dark background, they make a band of their own.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    paragraphs: 'An introduction, then a note under the figures [0-2]',
    media: { label: 'A picture or a video, for the arrangement beside it [0-1]', types: ['image', 'video'] },
    items: {
      label: 'Figures [2-6]',
      content: {
        title: 'The figure, such as 21 or 4 hr',
        paragraphs: 'What it counts, then a line about it [1-2]',
        icons: 'An icon [0-1]',
      },
    },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'row', label: 'In a row' },
        { value: 'grid', label: 'In a grid of cards' },
        { value: 'beside', label: 'Beside a picture' },
        { value: 'ledger', label: 'Between two rules' },
        { value: 'bars', label: 'As bars, to compare them' },
      ],
      default: 'row',
    },
    size: {
      type: 'select',
      label: 'Size of the figures',
      options: [
        { value: 'normal', label: 'Their usual size' },
        { value: 'large', label: 'Large' },
      ],
      default: 'normal',
      condition: { layout: { $in: ['row', 'grid', 'beside', 'ledger'] } },
    },
    side: {
      type: 'select',
      label: 'Where the picture sits',
      options: [
        { value: 'left', label: 'On the left' },
        { value: 'right', label: 'On the right' },
      ],
      default: 'left',
      condition: { layout: 'beside' },
    },
  },

  presets: {
    default: { label: 'In a row', params: { layout: 'row', size: 'normal' } },
    band: { label: 'Large, in a dark band', params: { layout: 'row', size: 'large', theme: 'dark' } },
    grid: { label: 'A grid of cards', params: { layout: 'grid', size: 'normal' } },
    beside: { label: 'Beside a picture', params: { layout: 'beside', size: 'normal', side: 'left' } },
    ledger: { label: 'Between two rules', params: { layout: 'ledger', size: 'normal' } },
    bars: { label: 'As bars, to compare them', params: { layout: 'bars' } },
  },
}

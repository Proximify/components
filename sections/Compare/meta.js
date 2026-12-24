export default {
  title: 'Compare',
  family: 'comparison',
  description:
    'Two sides set against each other, so a visitor sees what you do differently. The first side is what you are compared with, such as the usual way or what others offer, and its points are crossed out; the second is yours, its heading in your main colour and its points ticked. Each side is a heading, a line or two about it, and its points. Side by side, or one above the other at a reading width.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading',
    paragraphs: 'An introduction, then a note under the two sides [0-2]',
    links: 'Where to read more [0-1]',
    items: {
      label: 'The two sides: first what you are compared with, then yours [2]',
      content: {
        title: 'What the side is, such as A hot room, or The warm room',
        paragraphs: 'A line or two about it [0-2]',
        lists: 'Its points, one a line: crossed out on the first side, ticked on yours [1]',
      },
    },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'beside', label: 'Side by side' },
        { value: 'stacked', label: 'One above the other' },
      ],
      default: 'beside',
    },
  },

  presets: {
    default: { label: 'Side by side', params: { layout: 'beside' } },
    stacked: { label: 'One above the other', params: { layout: 'stacked' } },
  },
}

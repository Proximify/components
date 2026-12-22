export default {
  title: 'Cards',
  family: 'card-grid',
  description:
    'A set of cards, each with a heading and a line, and as you write them a line under the heading (who it is with, how long it takes), a picture, a small tag, points and a link. Laid out as a numbered index of large words, as lanes side by side, as panels with their points, as a board of grouped lists, as picture cards with the heading over the picture, or as documents and media to open — a CV as a PDF, a talk’s slides, a recording — each with its picture, or its icon and its kind.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading [0-1]',
    paragraphs: 'An introduction, then a note under the cards [0-2]',
    links: 'An action under the cards [0-1]',
    items: {
      label: 'Cards [2-12]',
      content: {
        pretitle: 'A small tag, such as a date or a kind [0-1]',
        title: 'Heading',
        subtitle: 'A line under the heading, such as who it is with, how long it takes or what it costs [0-1]',
        paragraphs: 'A line or two [0-2]',
        images: 'A picture, for picture cards, and after it, marked {role=dark}, its version for a dark place [0-1]',
        icons: 'An icon, for a document with no picture; without one, a mark for what its link opens [0-1]',
        lists: 'Points [0-1]',
        links: 'Where it leads [0-1]',
      },
    },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'index', label: 'A numbered index of large words' },
        { value: 'lanes', label: 'Lanes side by side, each with its link' },
        { value: 'panels', label: 'Panels with their points' },
        { value: 'board', label: 'A board of grouped lists' },
        { value: 'tiles', label: 'Picture cards, the heading over the picture' },
        { value: 'documents', label: 'Documents and media to open' },
      ],
      default: 'panels',
    },
    columns: {
      type: 'select',
      label: 'Columns',
      options: [
        { value: '2', label: 'Two' },
        { value: '3', label: 'Three' },
        { value: '4', label: 'Four' },
      ],
      default: '3',
      condition: { layout: { $in: ['lanes', 'panels', 'board', 'tiles', 'documents'] } },
    },
  },

  presets: {
    default: { label: 'Panels with points', params: { layout: 'panels', columns: '3' } },
    index: { label: 'Numbered index', params: { layout: 'index' } },
    lanes: { label: 'Lanes with links', params: { layout: 'lanes', columns: '4' } },
    board: { label: 'Board of lists', params: { layout: 'board', columns: '3' } },
    tiles: { label: 'Picture cards', params: { layout: 'tiles', columns: '3' } },
    documents: { label: 'Documents and media', params: { layout: 'documents', columns: '3' } },
  },
}

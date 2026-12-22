export default {
  title: 'Columns',
  family: 'grid',
  description:
    'Sections side by side: a form beside your contact details, a map beside your hours, two stories next to each other. Put the sections inside this one; each keeps its own look and takes the columns’ spacing instead of its own. In two, three or four equal columns, a wide column beside a narrow one, or one section in the first column and the rest stacked in a second. A heading above them is optional. On a phone they stack. A section that shows nothing — a form on a site that takes no submissions — gives up its column to the others.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'A heading above the columns [0-1]',
    paragraphs: 'A line under it [0-1]',
  },

  // The sections inside it, and the columns it offers them: the section's `grid:` key picks one,
  // the first when it picks none.
  children: {
    label: 'The sections side by side',
    hint: 'Each section inside takes the next column, or, with sections in the first column set, that many stack in the first and the rest in the second.',
    grid: [2, 3, 4, '60/40', '40/60'],
  },

  params: {
    firstColumn: {
      type: 'number',
      label: 'Sections in the first column',
      description: 'That many stack in the first column and the rest in a second beside them, at the widths of a two-column layout. Leave at 0 to fill the columns in turn.',
      default: 0,
    },
    gap: {
      type: 'select',
      label: 'Space between the columns',
      options: [
        { value: 'narrow', label: 'Narrow' },
        { value: 'medium', label: 'Medium' },
        { value: 'wide', label: 'Wide' },
      ],
      default: 'wide',
    },
  },

  presets: {
    default: { label: 'Two columns', params: { grid: 2, firstColumn: 0 } },
    wideNarrow: { label: 'A wide column and a narrow one', params: { grid: '60/40', firstColumn: 0 } },
    firstThenRest: { label: 'One section, the rest beside it', params: { grid: 2, firstColumn: 1 } },
    three: { label: 'Three columns', params: { grid: 3, firstColumn: 0, gap: 'medium' } },
  },
}

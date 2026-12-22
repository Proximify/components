export default {
  title: 'FAQ',
  family: 'faq',
  description:
    'Questions and their answers — an answer can hold links and lists — grouped under headings when you give a question a group. Questions that open one at a time beside the heading, two columns of answers in full, or a plain list. A link under the heading tells a visitor where to ask another.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading',
    paragraphs: 'An introduction [0-1]',
    links: 'Where to ask another question [0-1]',
    items: {
      label: 'Questions [2+]',
      content: {
        pretitle: 'The group it belongs to [0-1]',
        title: 'The question',
        paragraphs: 'The answer [0+]',
        lists: 'The answer as points [0-1]',
      },
    },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'accordion', label: 'One at a time, beside the heading' },
        { value: 'columns', label: 'Two columns, answers in full' },
        { value: 'list', label: 'A plain list' },
      ],
      default: 'accordion',
    },
  },

  presets: {
    default: { label: 'One at a time', params: { layout: 'accordion' } },
    columns: { label: 'Two columns', params: { layout: 'columns' } },
    list: { label: 'Plain list', params: { layout: 'list' } },
  },
}

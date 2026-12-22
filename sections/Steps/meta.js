export default {
  title: 'Steps',
  family: 'steps',
  description:
    'Things in order: the steps of a first visit or of a project, or the milestones of your story, each with when it happens if you like, such as Day 1 or 9:00. As numbered steps side by side, as milestones whose headings — a year, a figure — are set large, or as a timeline down the page.',

  content: {
    pretitle: 'A small label above the heading [0-1]',
    title: 'Heading',
    paragraphs: 'An introduction, then a note under the steps [0-2]',
    links: 'The action at the end [0-1]',
    items: {
      label: 'Steps [2-8]',
      content: {
        pretitle: 'When it happens, such as Day 1, Week 2 or 9:00: above the step, and on the timeline in place of its number [0-1]',
        title: 'The step — or, for milestones, the year',
        paragraphs: 'What happens [0-2]',
        icons: 'An icon [0-1]',
      },
    },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'numbered', label: 'Numbered steps side by side' },
        { value: 'milestones', label: 'Milestones with their headings set large' },
        { value: 'timeline', label: 'A timeline down the page' },
      ],
      default: 'numbered',
    },
  },

  presets: {
    default: { label: 'Numbered steps', params: { layout: 'numbered' } },
    milestones: { label: 'Milestones', params: { layout: 'milestones' } },
    timeline: { label: 'Timeline', params: { layout: 'timeline' } },
  },
}

export default {
  title: 'Spotlight',
  family: 'spotlight',
  description:
    'One thing, shown with its picture: a person and their story, a place, a product, an idea. A heading, a line under it, a few paragraphs, a line in someone’s own words set large, points and up to two links. The picture sits on the left or the right, above the words, or behind them; an icon stands in when there is no picture.',

  content: {
    pretitle: 'A small label above the heading, such as a role [0-1]',
    title: 'Heading',
    subtitle: 'A line under it [0-1]',
    paragraphs: 'The story [1-4]',
    quotes: 'A line in their own words, set large [0-1]',
    lists: 'Points [0-1]',
    links: 'Up to two links [0-2]',
    icons: 'An icon, when there is no picture [0-1]',
    media: { label: 'A picture or a video, and after it, marked {role=dark}, its version for a dark place [0-1]', types: ['image', 'video'] },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'beside', label: 'The picture beside the words' },
        { value: 'stacked', label: 'The picture above the words, centred' },
        { value: 'over', label: 'The picture behind the words' },
      ],
      default: 'beside',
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
    picture: {
      type: 'select',
      label: 'Picture shape',
      options: [
        { value: 'portrait', label: 'Tall' },
        { value: 'landscape', label: 'Wide' },
        { value: 'square', label: 'Square' },
        { value: 'round', label: 'Round' },
      ],
      default: 'portrait',
    },
    person: {
      type: 'boolean',
      label: 'The picture is of a person',
      description: 'Gives the picture the site’s portrait treatment.',
      default: false,
    },
  },

  presets: {
    default: { label: 'Picture on the left', params: { layout: 'beside', side: 'left', picture: 'portrait' } },
    right: { label: 'Picture on the right', params: { layout: 'beside', side: 'right', picture: 'portrait' } },
    profile: { label: 'A person, round portrait', params: { layout: 'beside', side: 'left', picture: 'round', person: true } },
    top: { label: 'Picture above, centred', params: { layout: 'stacked', picture: 'landscape' } },
    over: { label: 'Words over the picture', params: { layout: 'over', theme: 'dark' } },
  },
}

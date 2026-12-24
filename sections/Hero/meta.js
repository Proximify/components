export default {
  title: 'Hero',
  family: 'hero',
  description:
    'The opening of a page: one line, large, with what it promises under it, a short checklist (open to everyone, answered within a day) and up to two actions. The words can lie over a picture, sit beside it or above it, stand alone, or sit beside a grid of pictures. Figures can follow the actions.',

  // A picture that reaches the top of the window: the header lies over it. An author turns it off
  // with `underHeader: false`, as on a light opening a dark header would not read over.
  underHeader: true,

  content: {
    pretitle: 'A small label above the line [0-1]',
    title: 'The line',
    subtitle: 'A second line, under it [0-1]',
    paragraphs: 'One or two sentences [0-2]',
    links: 'The main action, then a quiet one [0-2]',
    lists: 'A short checklist under the sentences, such as open to everyone, or answered within a day [0-1]',
    icons: 'An icon above the label [0-1]',
    media: { label: 'A picture or a video. The grid arrangement shows up to four pictures; the others show the first, and a video beside the words. A picture’s version for a dark place goes right after it, marked {role=dark} [0-4]', types: ['image', 'video'] },
    items: { label: 'Figures under the actions [0-4]', content: { title: 'The figure', paragraphs: 'What it counts [1]' } },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'over', label: 'Words over the picture' },
        { value: 'beside', label: 'Picture beside the words' },
        { value: 'stacked', label: 'Picture under the words, centred' },
        { value: 'grid', label: 'A grid of pictures beside the words' },
        { value: 'text', label: 'Words alone' },
      ],
      default: 'over',
    },
    side: {
      type: 'select',
      label: 'Where the picture sits',
      options: [
        { value: 'right', label: 'On the right' },
        { value: 'left', label: 'On the left' },
      ],
      default: 'right',
    },
    size: {
      type: 'select',
      label: 'Size of the line',
      options: [
        { value: 'display', label: 'Display — the opening of the site' },
        { value: 'page', label: 'Page — the opening of an inner page' },
      ],
      default: 'page',
    },
    align: {
      type: 'select',
      label: 'Text alignment',
      options: [
        { value: 'left', label: 'Left' },
        { value: 'center', label: 'Centred' },
      ],
      default: 'left',
    },
    glow: {
      type: 'select',
      label: 'Where the light falls',
      description: 'Shows when your site’s Glow is turned on.',
      options: [
        { value: 'left', label: 'From the lower left' },
        { value: 'right', label: 'From the right' },
        { value: 'floor', label: 'From the floor' },
        { value: 'none', label: 'No glow' },
      ],
      default: 'left',
    },
    focus: {
      type: 'select',
      label: 'What to keep in view when the picture is cropped',
      options: [
        { value: 'center', label: 'The middle' },
        { value: 'top', label: 'The top' },
        { value: 'bottom', label: 'The bottom' },
        { value: 'left', label: 'The left' },
        { value: 'right', label: 'The right' },
      ],
      default: 'center',
    },
  },

  presets: {
    default: { label: 'Words over a picture', params: { layout: 'over', size: 'page', theme: 'dark' } },
    home: { label: 'The site’s opening, large', params: { layout: 'over', size: 'display', theme: 'dark' } },
    beside: { label: 'Picture beside the words', params: { layout: 'beside', side: 'right' } },
    stacked: { label: 'Picture under centred words', params: { layout: 'stacked', align: 'center' } },
    grid: { label: 'Grid of pictures', params: { layout: 'grid', side: 'right' } },
    text: { label: 'Words alone', params: { layout: 'text', glow: 'floor', theme: 'dark' } },
  },
}

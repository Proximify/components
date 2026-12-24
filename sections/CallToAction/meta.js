export default {
  title: 'Call to Action',
  family: 'cta',
  description:
    'A line and the action that follows it — book a visit, ask for a quote — with up to two buttons, a short checklist of what comes with it (two minutes, nothing to sign), a few figures as proof and a picture. As a band across the page, the words and the button side by side, a card inside the page, centred, or over a picture. A form of its own is the request form’s job: put one after this section, and link its button to it.',

  content: {
    pretitle: 'A small label above the line [0-1]',
    title: 'The line',
    paragraphs: 'One or two sentences, then a note [0-3]',
    links: 'The action, then a quiet one [0-2]',
    lists: 'A short checklist of what comes with the action, such as two minutes or nothing to sign: under the line, and beside it, over the button, when the words and the button sit side by side [0-1]',
    media: { label: 'A picture: beside the words in the band and the card, behind them in over; beside and centered show none [0-1]', types: ['image'] },
    items: { label: 'Figures as proof [0-3]', content: { title: 'The figure', paragraphs: 'What it counts [1]' } },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'band', label: 'A band, the picture beside it' },
        { value: 'beside', label: 'The words and the button side by side' },
        { value: 'card', label: 'A card inside the page' },
        { value: 'centered', label: 'Centred' },
        { value: 'over', label: 'Over the picture' },
      ],
      default: 'band',
    },
    glow: {
      type: 'select',
      label: 'Where the light falls',
      description: 'Shows when your site’s Glow is turned on.',
      options: [
        { value: 'right', label: 'From the right' },
        { value: 'left', label: 'From the lower left' },
        { value: 'floor', label: 'From the floor' },
        { value: 'none', label: 'No glow' },
      ],
      default: 'right',
    },
  },

  presets: {
    default: { label: 'Band with a picture', params: { layout: 'band', theme: 'dark' } },
    beside: { label: 'Words and button side by side', params: { layout: 'beside' } },
    card: { label: 'A card inside the page', params: { layout: 'card' } },
    centered: { label: 'Centred', params: { layout: 'centered', glow: 'floor', theme: 'dark' } },
    over: { label: 'Over a picture', params: { layout: 'over', theme: 'dark' } },
  },
}

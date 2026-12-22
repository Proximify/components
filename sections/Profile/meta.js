export default {
  title: 'Profile',
  family: 'profile',
  description:
    'One person in full, from your people: their portrait, their name as the page’s heading, their team and role, a line about them and their story, where they work, as their record says it, and how to reach them: a phone, an email, a website and their profiles. With the way back to the page above, by that page’s name, and up to two buttons in the opening, such as booking a session with them. The portrait beside their story, or round above their name with the story under it. On the page made for each person it shows the one the page is for; anywhere else, the one you choose for the section. On a person’s own page it comes first, and what they do follows, such as a timetable narrowed to them, then a request form.',

  content: {
    paragraphs: 'A line said of everyone, under their story, such as how sessions with them are booked [0-1]',
    links: 'Up to two buttons in the opening, such as booking a session with them [0-2]',
  },

  data: {
    // The person the section is given.
    person: { schema: '@std/person', single: true },
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'beside', label: 'The portrait beside their story' },
        { value: 'centered', label: 'A round portrait above their name, centred' },
      ],
      default: 'beside',
    },
  },

  presets: {
    default: { label: 'The portrait beside their story', params: { layout: 'beside' } },
    centered: { label: 'A round portrait above their name', params: { layout: 'centered' } },
  },
}

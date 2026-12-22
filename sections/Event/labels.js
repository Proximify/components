// The words an event's page draws itself, in the foundation's language. A site writes its own, in
// each of its languages, in a `yaml:labels` block. Each name over a fact can be left empty, and the
// fact stands without one. `{times}` is when the event starts and ends, on its own clock; `{n}` how
// many places it has; `register` is the button to where a visitor signs up, from the event's record.
export default {
  price: 'Price',
  time: 'When',
  where: 'Where',
  places: 'Places',
  deadline: 'Ask for a place by',
  organizer: 'Organized by',
  localTime: '{times}, local time',
  online: 'Online',
  count: '{n} places',
  register: 'Register',
  cancelled: 'Cancelled',
  postponed: 'Postponed',
  completed: 'This event has taken place',
}

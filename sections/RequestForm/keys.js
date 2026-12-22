// What a request can be about: a person, a place or a service, each one record. The form says so and
// sends its name only when the section's own fetch names it (utils/own.js); meta.js declares them,
// and the section reads them, from here.
export default {
  person: { schema: '@std/person', single: true },
  location: { schema: '@std/location', single: true },
  service: { schema: '@std/service', single: true },
}

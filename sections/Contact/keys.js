// The record a contact section can show in place of the details written in it: one location,
// whole, so its directions come with it. The section shows it only when its own fetch names it
// (utils/own.js); meta.js declares it, and the section reads it, from here.
export default {
  location: { schema: '@std/location', single: true, whole: true },
}

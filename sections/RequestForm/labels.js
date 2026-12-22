// The section's own words, in the foundation's language. A site writes its own, in each of its
// languages, in a `yaml:labels` block. The three field words name the fields the form asks for until
// its own are designed in a `yaml:form` block. `with`, `at` and `about` say what a request is about
// when the section's own fetch names a person, a place or a service; `{name}` is its name.
export default {
  nameField: 'Your name',
  emailField: 'Email',
  messageField: 'Your message',
  send: 'Send',
  sending: 'Sending…',
  sentTitle: 'Thank you — it is on its way.',
  sentText: 'We will be in touch within a day or two.',
  failed: 'That did not go through. Please try again in a moment.',
  required: '* Required',
  with: 'With {name}',
  at: 'At {name}',
  about: 'About {name}',
}

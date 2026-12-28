// A list with no records may still be waiting for them, or the question that asks for them may have
// failed. Neither says that there are none. Run it with `npm test`.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'

const at = (path) => new URL(`../${path}`, import.meta.url)
// Each type is a directory. A system may leave a file of its own beside them, as macOS does.
const sections = readdirSync(at('sections'), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(({ name }) => name)

test('a section with words for "none" says them only once its records have answered', () => {
  const lists = sections
    .map((name) => ({ name, source: readFileSync(at(`sections/${name}/index.jsx`), 'utf8') }))
    .filter(({ source }) => source.includes('labels.empty'))
  assert.ok(lists.length >= 4, `only ${lists.length} sections have such words`)
  for (const { name, source } of lists) {
    const key = source.match(/content\.data\?\.(\w+)/)?.[1]
    assert.ok(source.includes('block?.dataLoading'), `${name} says there are none while its records are on their way`)
    assert.ok(source.includes(`block?.dataError?.${key}`), `${name} says there are none when the question for \`${key}\` failed`)
  }
})

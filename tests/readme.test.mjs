// The README's tables, held to the code they describe. Run it with `npm test`.
//
// The file is an .mjs because the stylesheet's `@source` reads every .js and .jsx in the library, and
// would take words in this one for classes.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'

const at = (path) => new URL(`../${path}`, import.meta.url)
const read = (path) => readFileSync(at(path), 'utf8')

const readme = read('README.md')
const { vars, backgrounds } = await import(at('index.js'))
const types = {}
// Each type is a directory. A system may leave a file of its own beside them, as macOS does.
for (const { name } of readdirSync(at('sections'), { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
  types[name] = (await import(at(`sections/${name}/meta.js`))).default
}

const sorted = (list) => [...list].sort()
/** What a table's cell has in code marks: `right` `left` → ['right', 'left']. */
const codes = (cell) => [...cell.matchAll(/`([^`]+)`/g)].map((match) => match[1])
/** The rows of the table whose header row starts with `header`, each as its cells. */
function table(header) {
  const lines = readme.slice(readme.indexOf(`| ${header} |`)).split('\n')
  const rows = lines.slice(2, lines.findIndex((line) => !line.startsWith('|')))
  assert.ok(rows.length, `the README has a table of ${header}`)
  return rows.map((row) => row.split('|').slice(1, -1).map((cell) => cell.trim()))
}

test('the table of types names each one, with its arrangements', () => {
  const named = []
  for (const [names, , layouts] of table('Type')) {
    const row = [...names.matchAll(/\*\*(\w+)\*\*/g)].map((match) => match[1])
    named.push(...row)
    // A row of two types gives the arrangements of each in turn, between semicolons.
    const arranged = row.filter((name) => types[name]?.params?.layout)
    const cells = layouts.split(';').map(codes).filter((cell) => cell.length)
    assert.equal(cells.length, arranged.length, `arrangements given for ${names}`)
    arranged.forEach((name, i) => {
      const options = types[name].params.layout.options.map((option) => option.value ?? option)
      assert.deepEqual(sorted(cells[i]), sorted(options), `the arrangements of ${name}`)
    })
  }
  assert.deepEqual(sorted(named), sorted(Object.keys(types)))
  assert.equal(named.length, 30, 'the README says thirty')
  const arrangements = Object.values(types).flatMap((type) => type.params?.layout?.options ?? [])
  assert.equal(arrangements.length, Number(readme.match(/arrangements, (\d+) in all/)[1]))
})

test('the table of components names what each file exports', () => {
  for (const [names, file] of table('Component')) {
    const source = read(`components/${codes(file)[0]}`)
    for (const name of codes(names)) assert.match(source, new RegExp(`export (default )?function ${name}\\b`), name)
  }
})

test('the table of settings gives each one, with its values and its default', () => {
  const rows = table('Setting')
  assert.deepEqual(sorted(rows.map(([name]) => codes(name)[0])), sorted(Object.keys(vars)))
  for (const [cell, , values] of rows) {
    const [name] = codes(cell)
    assert.equal(values.match(/\*\*`([^`]+)`\*\*/)?.[1], vars[name].default, `the default of ${name}`)
    if (vars[name].options) {
      assert.deepEqual(sorted(codes(values)), sorted(vars[name].options), `the values of ${name}`)
    }
  }
  // The values an example gives are ones the setting has.
  const [, example] = readme.match(/```yaml\nappearance: dark\n[\s\S]*?\nvars:\n([\s\S]*?)```/)
  for (const [, name, value] of example.matchAll(/^ {2}([\w-]+): '?([^'\n]+)'?$/gm)) assert.ok(vars[name].options.includes(value), `${name}: ${value}`)
  const [, offered] = readme.match(/With `backgrounds`, (.+)/)
  assert.deepEqual(sorted(codes(offered).map((name) => name.replace('background: ', ''))), sorted(Object.keys(backgrounds)))
})

test('the table of records names types that draw them', () => {
  for (const [schema, ...names] of table('Records')) {
    for (const name of names.filter(Boolean)) {
      const drawn = Object.values(types[name].data).map((key) => key?.schema ?? key)
      assert.ok(drawn.includes(codes(schema)[0]), `${name} draws ${schema}`)
    }
  }
})

test("the values a foundation can set are the stylesheet's", () => {
  const styles = read('styles.css')
  const listed = styles.slice(styles.indexOf("A foundation's own design"), styles.indexOf('─── House style'))
  const values = new Set([...listed.matchAll(/--fit-[a-z]+(?:-[a-z]+)*/g)].map((match) => match[0]))
  assert.equal(values.size, Number(readme.match(/lists all (\d+)/)[1]))
  for (const [, name] of readme.matchAll(/(--fit-[a-z-]+):/g)) assert.ok(values.has(name), name)
})

test('the versions it works with are the ones it asks for', () => {
  const { peerDependencies: peers } = JSON.parse(read('package.json'))
  const said = [...readme.matchAll(/`(@uniweb\/\w+)` \(([\d.]+) or later\)/g)]
  const asked = Object.keys(peers).filter((name) => name.startsWith('@uniweb/'))
  assert.deepEqual(sorted(said.map(([, name]) => name)), sorted(asked))
  for (const [, name, version] of said) {
    assert.equal(peers[name].replace(/^[~^]/, ''), version, name)
  }
})

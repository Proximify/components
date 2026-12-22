import { useId } from 'react'
import { valueAt } from '@uniweb/kit'

// The fields of a form an author designed (`@std/form`, as kit's `useFormValues` hands them over:
// flattened, each with its dotted `path`), in the house's fields: the form engine's (Form.jsx), for a
// designed form and for a section that lays its fields out with something of its own (a pre-order,
// an estimate). Beyond what a short form asks, a form may ask for a box to tick, photos and groups of
// fields: a group draws its own
// fields inside it, and a file is drawn only where its bytes can go (`canUpload`). Every word is the
// author's: the label, the help, the placeholder and the choices. In two columns a short answer
// sits two to a row, and what needs the width (a long answer, a group, a file, a box to tick)
// takes the whole row.

const WIDE = new Set(['text', 'markdown', 'file', 'image', 'bool', 'boolean', 'group', 'object'])
const NUMBER = new Set(['int', 'integer', 'decimal', 'number'])
const AUTO = { email: 'email', phone: 'tel', name: 'name', first_name: 'given-name', last_name: 'family-name', company: 'organization', address: 'street-address' }

// A choice is a bare value, or `{ value, label }` when the two differ.
const choiceOf = (option) =>
  option && typeof option === 'object' ? { value: option.value ?? '', label: option.label ?? String(option.value ?? '') } : { value: option, label: String(option) }

function inputType(control) {
  if (NUMBER.has(control.type)) return 'number'
  if (control.type === 'date' || control.format === 'date') return 'date'
  if (control.type === 'datetime') return 'datetime-local'
  if (control.type === 'email' || control.format === 'email') return 'email'
  if (control.type === 'url' || control.format === 'url') return 'url'
  if (control.format === 'tel' || control.format === 'phone' || control.name === 'phone') return 'tel'
  return 'text'
}

function Field({ control, controls, values, setValue, disabled, canUpload, uid, columns }) {
  const id = `${uid}-${control.path}`
  const helpId = control.description ? `${id}-help` : undefined
  const label = control.label || control.name
  const span = columns === 2 && (control.isGroup || control.wide || WIDE.has(control.type)) ? 'sm:col-span-2' : ''
  const help = control.description ? <p id={helpId} className="fit-small mt-1.5">{control.description}</p> : null
  const star = control.required ? <span aria-hidden="true" className="text-link"> *</span> : null
  const value = valueAt(values, control.path)
  const set = (next) => setValue(control.path, next)
  const common = { id, name: control.path, required: !!control.required, disabled, 'aria-describedby': helpId }

  if (control.isGroup) {
    const depth = control.path.split('.').length
    const children = controls.filter((c) => c.path.startsWith(`${control.path}.`) && c.path.split('.').length === depth + 1)
    return (
      <fieldset className={`rounded-[var(--fit-radius-sm)] border border-border p-5 sm:p-6 ${span}`}>
        {control.label ? <legend className="fit-label px-2">{control.label}</legend> : null}
        {help ? <div className="mb-4">{help}</div> : null}
        <div className={`grid gap-5 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
          {children.map((child) => (
            <Field key={child.path} control={child} controls={controls} values={values} setValue={setValue} disabled={disabled} canUpload={canUpload} uid={uid} columns={columns} />
          ))}
        </div>
      </fieldset>
    )
  }

  if (control.type === 'bool' || control.type === 'boolean') {
    return (
      <div className={span}>
        <label htmlFor={id} className="fit-copy flex cursor-pointer items-start gap-3 !text-base">
          <input {...common} type="checkbox" checked={!!value} onChange={(e) => set(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[color:var(--primary)]" />
          <span>
            {label}
            {star}
          </span>
        </label>
        {help}
      </div>
    )
  }

  const heading = (
    <label htmlFor={id} className="fit-field-label">
      {label}
      {star}
    </label>
  )

  if (Array.isArray(control.enum) && control.enum.length) {
    return (
      <div className={span}>
        {heading}
        <select {...common} className="fit-field" value={value ?? ''} onChange={(e) => set(e.target.value)}>
          <option value="">{control.placeholder || ''}</option>
          {control.enum.map(choiceOf).map((choice) => (
            <option key={String(choice.value)} value={choice.value}>
              {choice.label}
            </option>
          ))}
        </select>
        {help}
      </div>
    )
  }

  if (control.type === 'text' || control.type === 'markdown') {
    return (
      <div className={span}>
        {heading}
        <textarea {...common} rows={5} className="fit-field" placeholder={control.placeholder || undefined} value={value ?? ''} onChange={(e) => set(e.target.value)} />
        {help}
      </div>
    )
  }

  if (control.type === 'file' || control.type === 'image') {
    if (!canUpload) return null
    const files = Array.isArray(value) ? value : []
    return (
      <div className={span}>
        {heading}
        <input
          {...common}
          type="file"
          required={!!control.required && !files.length}
          accept={control.accept || (control.type === 'image' ? 'image/*' : undefined)}
          multiple={!!control.multiple}
          onChange={(e) => set(Array.from(e.target.files || []))}
          className="fit-field cursor-pointer file:mr-4 file:cursor-pointer file:rounded-[var(--fit-radius-sm)] file:border-0 file:bg-muted file:px-4 file:py-2 file:font-bold file:text-heading"
        />
        {files.length ? <p className="fit-small mt-1.5">{files.map((file) => file.name).join(', ')}</p> : null}
        {help}
      </div>
    )
  }

  const type = inputType(control)
  const step = type === 'number' ? (control.type === 'int' || control.type === 'integer' ? 1 : 'any') : undefined
  return (
    <div className={span}>
      {heading}
      <input {...common} type={type} step={step} autoComplete={AUTO[control.name]} className="fit-field" placeholder={control.placeholder || undefined} value={value ?? ''} onChange={(e) => set(e.target.value)} />
      {help}
    </div>
  )
}

export default function FormFields({ controls = [], values, setValue, disabled = false, canUpload = false, columns = 1, className = '' }) {
  const uid = useId()
  const top = controls.filter((control) => !control.path.includes('.'))
  if (!top.length) return null
  // Two fields side by side read as one line, so a form of one or two short answers fills the width.
  const two = columns === 2 && top.length > 2 ? 2 : 1
  return (
    <div className={`grid gap-5 ${two === 2 ? 'sm:grid-cols-2' : ''} ${className}`}>
      {top.map((control) => (
        <Field key={control.path} control={control} controls={controls} values={values} setValue={setValue} disabled={disabled} canUpload={canUpload} uid={uid} columns={two} />
      ))}
    </div>
  )
}

// A field of a short form, on one line with the button (Form.jsx `inline`): its label kept for a
// screen reader, its words the field's own placeholder, else its label.
function Control({ control, value, onChange, id }) {
  const common = { id, name: control.path, required: !!control.required, className: 'fit-field' }
  if (control.enum?.length) {
    return (
      <select {...common} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
        <option value="">{control.placeholder || ''}</option>
        {control.enum.map((option) => (
          <option key={option.value ?? option} value={option.value ?? option}>{option.label || option.value || option}</option>
        ))}
      </select>
    )
  }
  if (control.type === 'text' || control.type === 'markdown') {
    return <textarea {...common} rows={5} value={value ?? ''} placeholder={control.placeholder} onChange={(e) => onChange(e.target.value)} />
  }
  const type =
    control.type === 'email' || control.format === 'email'
      ? 'email'
      : control.type === 'number' || control.type === 'integer'
        ? 'number'
        : control.type === 'date' || control.format === 'date'
          ? 'date'
          : control.name === 'phone' || control.format === 'phone'
            ? 'tel'
            : 'text'
  const auto = { email: 'email', phone: 'tel', name: 'name', first_name: 'given-name', last_name: 'family-name', company: 'organization' }[control.name]
  return <input {...common} type={type} autoComplete={auto} value={value ?? ''} placeholder={control.placeholder} onChange={(e) => onChange(e.target.value)} />
}

export function InlineField({ control, id, value, onChange }) {
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="fit-sr">{control.label || control.name}</label>
      <Control control={{ ...control, placeholder: control.placeholder || control.label }} id={id} value={value} onChange={onChange} />
    </div>
  )
}

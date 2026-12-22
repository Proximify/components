import { useId } from 'react'
import { useFormSubmit, useFormValues, valueAt } from '@uniweb/kit'
import Fields, { InlineField } from './FormFields.jsx'

// The form engine: a form an author designed (`@std/form`, a `yaml:form` block), its fields, its
// sending through the site's submit service to wherever the site says forms go, its thanks and its
// error. Every form of the foundation sends through it: the designed form below — a request, a
// sign-up — and the ones that lay their fields out with something of their own (a pre-order, an
// estimate), which use `useForm` and the parts — Fields, FormFoot, Thanks — and send their extras
// with what the visitor wrote (an order's lines and total, an estimate and the answers behind it).
//
// With nowhere to send it, a form draws nothing: a form that sends nothing would be a pretence.
// `context` travels with what is sent — the person a request is for, say — and every word on the
// form is the section's or the author's.

/** Whether this site takes submissions, so a form can be drawn. */
export function useFormReady(block) {
  return useFormSubmit({ block }).canSubmit
}

// What arrives says who it is from, without opening it: the default for a designed form.
const whoFrom = (formId) => (v) => ({ title: v.name || [v.first_name, v.last_name].filter(Boolean).join(' ') || v.company || v.email || formId, subtitle: v.email })

/**
 * The engine: the fields of `definition` and what the visitor wrote in them, and `send`, which
 * sends it with `extra` beside it. `fieldLabels` names a field the section's own words label — a
 * sign-up's email field — so the label is translated with the section's labels; a label written on
 * the field itself comes first. `summary` is how what arrives is named (`{ title, subtitle, tag }`).
 */
export function useForm({ definition, block, formId, context, summary, fieldLabels }) {
  const { controls: written, values, setValue, formData, files, reset } = useFormValues(definition)
  const controls = fieldLabels ? written.map((control) => (control.label || !fieldLabels[control.name] ? control : { ...control, label: fieldLabels[control.name] })) : written
  const { submit, status, canSubmit, canUploadFiles, prepare } = useFormSubmit({ block, context: { formId, ...context }, summary: summary || whoFrom(formId) })
  const sending = status === 'submitting'
  // The form's submit: what the visitor wrote, and `extra`; held back while sending, or until `ready`.
  const send = async (event, { extra, ready = true, onSent } = {}) => {
    event.preventDefault()
    if (sending || !ready) return
    try {
      await submit(extra ? { ...formData, ...extra } : formData, files.length ? { files } : {})
      reset()
      onSent?.()
    } catch {
      /* status is now "error"; the line under the button says so */
    }
  }
  return { controls, values, setValue, files, status, sending, canSubmit, canUploadFiles, prepare, send }
}

/** What a visitor reads once it has gone: the section's thanks. */
export function Thanks({ labels, className = '' }) {
  return (
    <div role="status" className={`fit-panel fit-edge p-8 ${className}`}>
      <p className="fit-title">{labels.sentTitle}</p>
      {labels.sentText ? <p className="fit-copy mt-3">{labels.sentText}</p> : null}
    </div>
  )
}

/**
 * The foot of a form: its button, the line that says it did not go through, and the section's note
 * on the fields it needs (`required`, when the form has any). `wrap` gives them a box of their own.
 */
export function FormFoot({ labels, status, disabled, required = true, wrap = true, className = '', buttonClassName = '', errorClassName = 'mt-4' }) {
  const sending = status === 'submitting'
  const button = (
    <button type="submit" className={`fit-btn fit-btn-action ${buttonClassName}`} disabled={disabled ?? sending}>
      {sending ? labels.sending : labels.send}
    </button>
  )
  const error = status === 'error' ? <p role="alert" className={`fit-copy ${errorClassName} font-bold`}>{labels.failed}</p> : null
  const note = required && labels.required ? <p className="fit-small mt-4">{labels.required}</p> : null
  if (!wrap) {
    return (
      <>
        {button}
        {error}
        {note}
      </>
    )
  }
  return (
    <div className={className}>
      {button}
      {error}
      {note}
    </div>
  )
}

/**
 * A form an author designed, drawn whole: its fields, stacked or two to a row (`columns`), then its
 * foot; or `inline`, a field or two and the button on one line, as an opening, a closing band or a
 * "tell me first" offers it, each field keeping its label for a screen reader.
 */
export default function Form({ definition, block, formId, context, labels, fieldLabels = {}, className = '', columns = 2, inline = false }) {
  const uid = useId()
  const form = useForm({ definition, block, formId, context, fieldLabels })
  const { controls, values, setValue, status, sending, canSubmit, canUploadFiles, prepare, send } = form
  if (!canSubmit || !controls.length) return null

  if (status === 'success') return <Thanks labels={labels} className={className} />
  if (inline) {
    return (
      <form onSubmit={(event) => send(event)} onFocus={prepare} className={`flex flex-col gap-3 sm:flex-row sm:items-start ${className}`}>
        {controls.map((control) => (
          <InlineField key={control.path} control={control} id={`${uid}-${control.path}`} value={valueAt(values, control.path)} onChange={(v) => setValue(control.path, v)} />
        ))}
        <FormFoot labels={labels} status={status} wrap={false} required={false} buttonClassName="shrink-0" errorClassName="sm:basis-full" />
      </form>
    )
  }
  return (
    <form onSubmit={(event) => send(event)} onFocus={prepare} className={`grid gap-5 ${className}`}>
      <Fields controls={controls} values={values} setValue={setValue} disabled={sending} canUpload={canUploadFiles} columns={columns} />
      <FormFoot labels={labels} status={status} />
    </form>
  )
}

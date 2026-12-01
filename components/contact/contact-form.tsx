'use client'

import { AlertCircle, ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import {
  contactFields,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from '@/lib/contact-validation'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const fieldMeta: Record<ContactField, { label: string; type?: string; autoComplete?: string; placeholder: string }> = {
  name: { label: 'Name', autoComplete: 'name', placeholder: 'Your name' },
  email: { label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
  subject: { label: 'Subject', placeholder: 'What is this about?' },
  message: { label: 'Message', placeholder: 'Tell me a little about your project…' },
}

export function ContactForm() {
  const [clientErrors, setClientErrors] = useState<ContactErrors>({})
  const formRef = useRef<HTMLFormElement>(null)

  function readValues(form: HTMLFormElement): ContactValues {
    const data = new FormData(form)
    return Object.fromEntries(contactFields.map((f) => [f, String(data.get(f) ?? '')])) as ContactValues
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = readValues(event.currentTarget)
    const nextErrors = validateContact(values)
    setClientErrors(nextErrors)
    const firstInvalid = contactFields.find((f) => nextErrors[f])
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  function handleBlur(field: ContactField, form: HTMLFormElement | null) {
    if (!form || !clientErrors[field]) return
    const fieldError = validateContact(readValues(form))[field]
    setClientErrors((prev) => ({ ...prev, [field]: fieldError }))
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-6"
      aria-describedby="contact-hint"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {(['name', 'email'] as const).map((field) => (
          <Field key={field} field={field} error={clientErrors[field]} onBlur={(f) => handleBlur(f, formRef.current)} />
        ))}
      </div>
      <Field field="subject" error={clientErrors.subject} onBlur={(f) => handleBlur(f, formRef.current)} />
      <Field field="message" error={clientErrors.message} multiline onBlur={(f) => handleBlur(f, formRef.current)} />

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-accent px-8 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5"
        >
          Continue in email app
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
        <p id="contact-hint" className="text-xs text-muted-foreground">
          Your email app will open with your message ready to send.
        </p>
      </div>
    </form>
  )
}

function Field({
  field,
  error,
  multiline = false,
  onBlur,
}: {
  field: ContactField
  error?: string
  multiline?: boolean
  onBlur: (field: ContactField) => void
}) {
  const meta = fieldMeta[field]
  const id = `contact-${field}`
  const errorId = `${id}-error`
  const shared = {
    id,
    name: field,
    required: true,
    placeholder: meta.placeholder,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    onBlur: () => onBlur(field),
    className: cn(
      'w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-foreground outline-none transition-colors placeholder:text-subtle focus-visible:outline-none',
      error ? 'border-destructive' : 'border-border-strong focus:border-accent-ink',
    ),
  }

  return (
    <div>
      <label htmlFor={id} className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {meta.label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={5} className={cn(shared.className, 'resize-y')} />
      ) : (
        <input {...shared} type={meta.type ?? 'text'} autoComplete={meta.autoComplete} />
      )}
      {error ? (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm text-destructive">
          <AlertCircle className="size-3.5" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  )
}


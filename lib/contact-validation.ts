export const contactFields = ['name', 'email', 'subject', 'message'] as const
export type ContactField = (typeof contactFields)[number]
export type ContactValues = Record<ContactField, string>
export type ContactErrors = Partial<Record<ContactField, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (name.length < 2) errors.name = 'Please enter your name.'
  else if (name.length > 100) errors.name = 'Name must be under 100 characters.'

  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(email) || email.length > 200)
    errors.email = 'Please enter a valid email address.'

  if (subject.length < 3) errors.subject = 'Please add a short subject.'
  else if (subject.length > 150) errors.subject = 'Subject must be under 150 characters.'

  if (message.length < 20) errors.message = 'Please write at least 20 characters.'
  else if (message.length > 5000) errors.message = 'Message must be under 5,000 characters.'

  return errors
}

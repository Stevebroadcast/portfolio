'use server'

import {
  contactFields,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from '@/lib/contact-validation'

export type ContactState = {
  status: 'idle' | 'success' | 'invalid' | 'error' | 'not_configured'
  message?: string
  errors?: ContactErrors
}

/**
 * Sends contact messages through Resend when configured.
 * Set RESEND_API_KEY and CONTACT_TO_EMAIL (and optionally CONTACT_FROM_EMAIL)
 * in your project environment variables to enable delivery.
 */
export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  if (formData.get('company')) {
    return { status: 'success', message: 'Thanks — your message has been sent.' }
  }

  const values = Object.fromEntries(
    contactFields.map((field) => [field, String(formData.get(field) ?? '')]),
  ) as ContactValues

  const errors = validateContact(values)
  if (Object.keys(errors).length > 0) {
    return { status: 'invalid', errors, message: 'Please fix the highlighted fields.' }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !to) {
    return {
      status: 'not_configured',
      message:
        "The contact form isn't connected to an email service yet, so your message was not sent. Please email me directly instead.",
    }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: values.email.trim(),
        subject: `[Portfolio] ${values.subject.trim()}`,
        text: `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
      }),
    })

    if (!response.ok) {
      return {
        status: 'error',
        message: 'Something went wrong while sending. Please try again or email me directly.',
      }
    }

    return { status: 'success', message: "Thanks — your message has been sent. I'll be in touch soon." }
  } catch {
    return {
      status: 'error',
      message: 'Something went wrong while sending. Please try again or email me directly.',
    }
  }
}

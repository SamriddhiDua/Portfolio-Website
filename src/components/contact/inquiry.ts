export type Inquiry = {
  name: string
  email: string
  type: string
  scope: string
  message: string
}

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>

export const emptyInquiry: Inquiry = { name: '', email: '', type: '', scope: '', message: '' }

export function validateInquiry(values: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.type) errors.type = 'Choose an inquiry type.'
  if (!values.message.trim()) errors.message = 'Enter a message.'
  return errors
}

export function inquiryMailto(recipient: string, values: Inquiry): string {
  const subject = 'Portfolio inquiry — ' + values.type
  const body = [
    'Name: ' + values.name.trim(),
    'Email: ' + values.email.trim(),
    'Type: ' + values.type,
    ...(values.scope ? ['Scope: ' + values.scope] : []),
    '',
    values.message.trim(),
  ].join('\n')
  return 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}

export async function deliverInquiry(endpoint: string, values: Inquiry): Promise<void> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })
  if (!response.ok) throw new Error('Inquiry delivery failed')
}

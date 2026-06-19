'use server'

type SubmitResult = {
  success: boolean
  message: string
}

export async function submitEntry(formData: FormData): Promise<SubmitResult> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY

  if (!accessKey) {
    return {
      success: false,
      message: 'Form is not configured. Please contact support.',
    }
  }

  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const company = String(formData.get('company') ?? '').trim()

  if (!name || !email || !company) {
    return { success: false, message: 'Please fill in all required fields.' }
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      company,
      subject: 'M365 Summit 2026 Giveaway Entry',
      from_name: 'M365 Summit Giveaway',
    }),
  })

  const result = await response.json()

  if (!response.ok || !result.success) {
    return {
      success: false,
      message: result.message ?? 'Something went wrong. Please try again.',
    }
  }

  return {
    success: true,
    message: 'You are entered! Good luck — we will contact winners by email.',
  }
}

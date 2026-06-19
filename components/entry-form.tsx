'use client'

import { useState } from 'react'
import { Loader2, CheckCircle2 } from 'lucide-react'

import { submitEntry } from '@/app/actions/submit-entry'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function EntryForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('loading')
    setMessage('')

    const formData = new FormData(event.currentTarget)
    const result = await submitEntry(formData)

    if (result.success) {
      setStatus('success')
      setMessage(result.message)
      event.currentTarget.reset()
    } else {
      setStatus('error')
      setMessage(result.message)
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <CheckCircle2 className="size-12 text-primary" aria-hidden="true" />
        <p className="text-base font-medium text-card-foreground">{message}</p>
        <p className="text-sm text-muted-foreground">
          Follow CyberArmor for updates on the Vancouver M365 Summit.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Full name</Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="Jane Smith"
          required
          autoComplete="name"
          disabled={status === 'loading'}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Work email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="jane@company.com"
          required
          autoComplete="email"
          disabled={status === 'loading'}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="company">Company</Label>
        <Input
          id="company"
          name="company"
          type="text"
          placeholder="Your organization"
          required
          autoComplete="organization"
          disabled={status === 'loading'}
        />
      </div>

      {status === 'error' && (
        <p className="text-sm text-destructive" role="alert">{message}</p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={status === 'loading'}>
        {status === 'loading' ? (
          <>
            <Loader2 className="animate-spin" aria-hidden="true" />
            Submitting…
          </>
        ) : (
          'Enter giveaway'
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground leading-relaxed">
        By entering, you agree to be contacted by CyberArmor regarding this giveaway.
        No purchase necessary.
      </p>
    </form>
  )
}

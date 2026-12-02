'use client'

import { useActionState } from 'react'
import { LogIn } from 'lucide-react'
import { joinGame, type JoinState } from '@/app/actions/game'
import { Button } from '@/components/ui/button'

const inputClass =
  'h-11 w-full rounded-lg border bg-background px-3 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

export function JoinForm({ initialCode = '' }: { initialCode?: string }) {
  const [state, action, pending] = useActionState<JoinState, FormData>(joinGame, { code: initialCode })

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="code" className="text-sm font-medium">
          Κωδικός παιχνιδιού
        </label>
        <input
          id="code"
          name="code"
          required
          maxLength={6}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          defaultValue={state.code}
          placeholder="π.χ. K7QX2M"
          className={`${inputClass} font-mono text-lg tracking-[0.3em] uppercase`}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium">
          Το όνομά σου
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={24}
          autoComplete="nickname"
          defaultValue={state.name}
          placeholder="π.χ. Μαρία Κ."
          className={inputClass}
        />
      </div>
      {state.error && (
        <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending} className="h-11 text-base">
        <LogIn data-icon="inline-start" aria-hidden="true" />
        {pending ? 'Σύνδεση…' : 'Μπες στο παιχνίδι'}
      </Button>
    </form>
  )
}

'use client'

import { useFormStatus } from 'react-dom'
import { Plus } from 'lucide-react'
import { createGame } from '@/app/actions/game'
import { Button } from '@/components/ui/button'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" variant="outline" size="lg" disabled={pending} className="h-11 w-full text-base">
      <Plus data-icon="inline-start" aria-hidden="true" />
      {pending ? 'Δημιουργία…' : 'Νέο παιχνίδι'}
    </Button>
  )
}

export function CreateGameButton() {
  return (
    <form action={createGame}>
      <SubmitButton />
    </form>
  )
}

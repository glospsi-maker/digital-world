import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Leaderboard } from '@/components/leaderboard'
import { isHost, normalizeCode } from '@/lib/game'
import { TOTAL_QUESTIONS } from '@/lib/questions'

export default async function HostPage({ params }: { params: Promise<{ code: string }> }) {
  const code = normalizeCode((await params).code)
  const game = await isHost(code)
  if (!game) redirect(`/?code=${encodeURIComponent(code)}`)

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <main className="flex flex-1 flex-col gap-8 px-4 py-6 md:px-10 md:py-10">
        <Link href="/" className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Αρχική
        </Link>

        <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-primary uppercase">Πίνακας εκπαιδευτικού</p>
          <h1 className="text-balance text-3xl font-bold md:text-4xl">{game.title}</h1>
          <p className="text-muted-foreground">Οι μαθητές μπαίνουν στην αρχική σελίδα και πληκτρολογούν τον κωδικό:</p>
          <p
            className="rounded-2xl border-2 border-primary bg-primary/10 px-8 py-6 font-mono text-5xl font-bold tracking-[0.3em] text-primary md:text-7xl"
            aria-label={`Κωδικός παιχνιδιού: ${code.split('').join(' ')}`}
          >
            {code}
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li>{TOTAL_QUESTIONS} ερωτήσεις</li>
            <li>100 πόντοι ανά σωστή</li>
            <li>+20 μπόνους ανά σερί (έως +100)</li>
          </ul>
        </div>
      </main>
      <aside className="border-t bg-card/50 px-4 py-6 lg:sticky lg:top-0 lg:h-dvh lg:w-96 lg:overflow-y-auto lg:border-t-0 lg:border-l">
        <Leaderboard code={code} large />
      </aside>
    </div>
  )
}

import { GraduationCap, Trophy } from 'lucide-react'
import { CreateGameButton } from '@/components/create-game-button'
import { JoinForm } from '@/components/join-form'
import { normalizeCode } from '@/lib/game'
import { TOTAL_QUESTIONS } from '@/lib/questions'

export default async function HomePage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col justify-center gap-10 px-4 py-12">
      <header className="flex flex-col gap-3">
        <p className="font-mono text-xs tracking-[0.25em] text-primary uppercase">01001010 · Παιχνίδι γνώσεων</p>
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">Ψηφιακός Κόσμος</h1>
        <p className="max-w-xl text-pretty text-muted-foreground">
          Απάντησε σε ερωτήσεις για bits, Bytes, pixels και ψηφιακή εικόνα. Κάθε σωστή απάντηση δίνει πόντους — και τα
          σερί δίνουν μπόνους.
        </p>
      </header>

      <div className="flex flex-col gap-4 md:flex-row">
        <section aria-labelledby="join-title" className="flex flex-1 flex-col gap-5 rounded-xl border bg-card p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Trophy className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="join-title" className="font-semibold">
                Είμαι μαθητής
              </h2>
              <p className="text-sm text-muted-foreground">Βάλε τον κωδικό που σου έδωσε ο εκπαιδευτικός.</p>
            </div>
          </div>
          <JoinForm initialCode={code ? normalizeCode(code).slice(0, 6) : ''} />
        </section>

        <section aria-labelledby="host-title" className="flex flex-col gap-5 rounded-xl border bg-card p-6 md:w-80">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="host-title" className="font-semibold">
                Είμαι εκπαιδευτικός
              </h2>
              <p className="text-sm text-muted-foreground">Δημιούργησε παιχνίδι και μοίρασε τον κωδικό.</p>
            </div>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li>· Μοναδικός 6ψήφιος κωδικός</li>
            <li>· Ζωντανή κατάταξη μαθητών</li>
            <li>· {TOTAL_QUESTIONS} ερωτήσεις από τη θεωρία</li>
          </ul>
          <div className="mt-auto">
            <CreateGameButton />
          </div>
        </section>
      </div>
    </main>
  )
}

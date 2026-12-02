import { eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { Leaderboard } from '@/components/leaderboard'
import { QuizPlayer } from '@/components/quiz-player'
import { db } from '@/lib/db'
import { answers } from '@/lib/db/schema'
import { getCurrentPlayer, normalizeCode } from '@/lib/game'
import { getPublicQuestions } from '@/lib/questions'

export default async function PlayPage({ params }: { params: Promise<{ code: string }> }) {
  const code = normalizeCode((await params).code)
  const current = await getCurrentPlayer(code)
  if (!current) redirect(`/?code=${encodeURIComponent(code)}`)

  const { player } = current
  const rows = await db.select({ i: answers.questionIndex }).from(answers).where(eq(answers.playerId, player.id))

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <main className="flex flex-1 flex-col gap-6 px-4 py-6 md:px-8 md:py-10">
        <header className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-primary uppercase">Ψηφιακός Κόσμος</p>
            <h1 className="text-2xl font-bold">Γεια σου, {player.name}</h1>
          </div>
          <p className="font-mono text-sm text-muted-foreground">
            Κωδικός <span className="font-bold tracking-widest text-foreground">{code}</span>
          </p>
        </header>
        <QuizPlayer
          code={code}
          questions={getPublicQuestions()}
          answeredIndices={rows.map((r) => r.i)}
          initialScore={player.score}
          initialStreak={player.streak}
        />
      </main>
      <aside className="border-t bg-card/50 px-4 py-6 lg:sticky lg:top-0 lg:h-dvh lg:w-80 lg:overflow-y-auto lg:border-t-0 lg:border-l">
        <Leaderboard code={code} />
      </aside>
    </div>
  )
}

'use client'

import useSWR from 'swr'
import { Crown, Flame, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

export type LeaderboardPlayer = {
  rank: number
  name: string
  score: number
  correct: number
  answered: number
  streak: number
  me: boolean
}

type LeaderboardData = { total: number; players: LeaderboardPlayer[] }

const fetcher = async (url: string) => {
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) throw new Error('Αποτυχία φόρτωσης κατάταξης')
  return (await res.json()) as LeaderboardData
}

export function useLeaderboard(code: string) {
  return useSWR(`/api/games/${code}/leaderboard`, fetcher, {
    refreshInterval: 2000,
    revalidateOnFocus: true,
  })
}

export function Leaderboard({ code, large = false }: { code: string; large?: boolean }) {
  const { data, error, isLoading } = useLeaderboard(code)
  const players = data?.players ?? []

  return (
    <section aria-labelledby="leaderboard-title" className="flex h-full flex-col gap-4">
      <header className="flex items-center justify-between gap-2">
        <h2 id="leaderboard-title" className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          Κατάταξη
        </h2>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Ζωντανά
          <Users className="ml-2 size-3.5" aria-hidden="true" />
          <span>{players.length}</span>
        </span>
      </header>

      {error && <p className="text-sm text-destructive">Η κατάταξη δεν φορτώθηκε. Ξαναδοκιμάζουμε…</p>}

      {isLoading && !data ? (
        <ul className="flex flex-col gap-2" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <li key={i} className="h-12 animate-pulse rounded-lg bg-muted" />
          ))}
        </ul>
      ) : players.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          Περιμένουμε τους πρώτους μαθητές…
        </p>
      ) : (
        <ol className="flex flex-col gap-2" aria-live="polite">
          {players.map((p) => (
            <li
              key={`${p.rank}-${p.name}`}
              className={cn(
                'flex items-center gap-3 rounded-lg border bg-card px-3 transition-colors',
                large ? 'py-3' : 'py-2',
                p.me && 'border-primary bg-primary/10',
                p.rank === 1 && !p.me && 'border-primary/40',
              )}
            >
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold',
                  p.rank === 1 ? 'bg-primary text-primary-foreground' : p.rank <= 3 ? 'bg-accent/20 text-accent' : 'bg-muted text-muted-foreground',
                )}
              >
                {p.rank === 1 ? <Crown className="size-4" aria-label="1η θέση" /> : p.rank}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className={cn('truncate font-medium', large && 'text-lg')}>
                  {p.name}
                  {p.me && <span className="ml-1.5 text-xs font-normal text-primary">(εσύ)</span>}
                </span>
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  {p.answered}/{data?.total ?? 0} ερωτήσεις
                  {p.streak >= 2 && (
                    <span className="flex items-center gap-0.5 text-accent">
                      <Flame className="size-3" aria-hidden="true" />
                      {p.streak} σερί
                    </span>
                  )}
                </span>
              </div>
              <span className={cn('font-mono font-bold tabular-nums', large ? 'text-xl' : 'text-base', p.rank === 1 && 'text-primary')}>
                {p.score}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

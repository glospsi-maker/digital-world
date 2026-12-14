'use server'

import { randomBytes, randomUUID } from 'node:crypto'
import { and, eq, sql } from 'drizzle-orm'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { db } from '@/lib/db'
import { answers, games, players } from '@/lib/db/schema'
import { CODE_PATTERN, cookieOptions, getCurrentPlayer, getGameByCode, hostCookie, normalizeCode, playerCookie } from '@/lib/game'
import { QUESTIONS, pointsFor } from '@/lib/questions'

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function generateCode() {
  const bytes = randomBytes(6)
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('')
}

export async function createGame() {
  const hostToken = randomBytes(24).toString('hex')
  let code = ''
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateCode()
    const inserted = await db
      .insert(games)
      .values({ code: candidate, hostToken })
      .onConflictDoNothing()
      .returning({ code: games.code })
    if (inserted.length) {
      code = candidate
      break
    }
  }
  if (!code) throw new Error('Δεν ήταν δυνατή η δημιουργία κωδικού. Δοκιμάστε ξανά.')

  ;(await cookies()).set(hostCookie(code), hostToken, cookieOptions)
  redirect(`/host/${code}`)
}

export type JoinState = { error?: string; code?: string; name?: string }

export async function joinGame(_prev: JoinState, formData: FormData): Promise<JoinState> {
  const code = normalizeCode(formData.get('code'))
  const name = String(formData.get('name') ?? '').trim().replace(/\s+/g, ' ')

  if (!CODE_PATTERN.test(code)) return { error: 'Ο κωδικός πρέπει να έχει 6 χαρακτήρες.', code, name }
  if (name.length < 2 || name.length > 24) return { error: 'Το όνομα πρέπει να έχει 2 έως 24 χαρακτήρες.', code, name }

  const game = await getGameByCode(code)
  if (!game) return { error: 'Δεν βρέθηκε παιχνίδι με αυτόν τον κωδικό.', code, name }

  const existing = await getCurrentPlayer(code)
  if (existing) redirect(`/play/${code}`)

  const [taken] = await db
    .select({ id: players.id })
    .from(players)
    .where(and(eq(players.gameId, game.id), sql`lower(${players.name}) = lower(${name})`))
    .limit(1)
  if (taken) return { error: 'Αυτό το όνομα χρησιμοποιείται ήδη. Διάλεξε άλλο.', code, name }

  const id = randomUUID()
  await db.insert(players).values({ id, gameId: game.id, name })
  ;(await cookies()).set(playerCookie(code), id, cookieOptions)
  redirect(`/play/${code}`)
}

export type AnswerResult =
  | { ok: true; isCorrect: boolean; correctIndex: number; explanation: string; points: number; score: number; streak: number }
  | { ok: false; error: string }

export async function submitAnswer(code: string, questionIndex: number, optionIndex: number): Promise<AnswerResult> {
  const normalized = normalizeCode(code)
  const current = await getCurrentPlayer(normalized)
  if (!current) return { ok: false, error: 'Η συμμετοχή σου έληξε. Μπες ξανά με τον κωδικό.' }

  const question = Number.isInteger(questionIndex) ? QUESTIONS[questionIndex] : undefined
  if (!question || !Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= question.o.length) {
    return { ok: false, error: 'Μη έγκυρη απάντηση.' }
  }

  const { player } = current
  const isCorrect = optionIndex === question.a
  const points = pointsFor(isCorrect, player.streak)

  const inserted = await db
    .insert(answers)
    .values({ playerId: player.id, questionIndex, isCorrect, points })
    .onConflictDoNothing()
    .returning({ points: answers.points })

  if (!inserted.length) {
    return { ok: false, error: 'Έχεις ήδη απαντήσει σε αυτή την ερώτηση.' }
  }

  const [updated] = await db
    .update(players)
    .set({
      score: sql`${players.score} + ${points}`,
      correct: sql`${players.correct} + ${isCorrect ? 1 : 0}`,
      answered: sql`${players.answered} + 1`,
      streak: isCorrect ? sql`${players.streak} + 1` : 0,
      updatedAt: new Date(),
    })
    .where(eq(players.id, player.id))
    .returning({ score: players.score, streak: players.streak })

  return {
    ok: true,
    isCorrect,
    correctIndex: question.a,
    explanation: question.e,
    points,
    score: updated.score,
    streak: updated.streak,
  }
}

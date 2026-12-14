import 'server-only'
import { and, asc, desc, eq } from 'drizzle-orm'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'
import { games, players } from '@/lib/db/schema'

export const CODE_PATTERN = /^[A-Z0-9]{6}$/

export function normalizeCode(raw: unknown) {
  return String(raw ?? '').trim().toUpperCase().replace(/\s+/g, '')
}

export const hostCookie = (code: string) => `dw_host_${code}`
export const playerCookie = (code: string) => `dw_player_${code}`

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'none' as const,
  secure: true,
  path: '/',
  maxAge: 60 * 60 * 24,
}

export async function getGameByCode(code: string) {
  if (!CODE_PATTERN.test(code)) return null
  const [game] = await db.select().from(games).where(eq(games.code, code)).limit(1)
  return game ?? null
}

export async function getCurrentPlayer(code: string) {
  const game = await getGameByCode(code)
  if (!game) return null
  const playerId = (await cookies()).get(playerCookie(code))?.value
  if (!playerId) return null
  const [player] = await db
    .select()
    .from(players)
    .where(and(eq(players.id, playerId), eq(players.gameId, game.id)))
    .limit(1)
  return player ? { game, player } : null
}

export async function isHost(code: string) {
  const game = await getGameByCode(code)
  if (!game) return null
  const token = (await cookies()).get(hostCookie(code))?.value
  return token && token === game.hostToken ? game : null
}

export async function getLeaderboard(gameId: number) {
  return db
    .select({
      id: players.id,
      name: players.name,
      score: players.score,
      correct: players.correct,
      answered: players.answered,
      streak: players.streak,
    })
    .from(players)
    .where(eq(players.gameId, gameId))
    .orderBy(desc(players.score), desc(players.correct), asc(players.updatedAt))
}

import { cookies } from 'next/headers'
import { getGameByCode, getLeaderboard, normalizeCode, playerCookie } from '@/lib/game'
import { TOTAL_QUESTIONS } from '@/lib/questions'

export const dynamic = 'force-dynamic'

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const code = normalizeCode((await params).code)
  const game = await getGameByCode(code)
  if (!game) return Response.json({ error: 'not_found' }, { status: 404 })

  const myId = (await cookies()).get(playerCookie(code))?.value
  const rows = await getLeaderboard(game.id)

  return Response.json(
    {
      total: TOTAL_QUESTIONS,
      players: rows.map(({ id, ...rest }, i) => ({ ...rest, rank: i + 1, me: id === myId })),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

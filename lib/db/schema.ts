import { boolean, integer, pgTable, primaryKey, serial, text, timestamp, varchar } from 'drizzle-orm/pg-core'

export const games = pgTable('games', {
  id: serial('id').primaryKey(),
  code: varchar('code', { length: 6 }).notNull().unique(),
  hostToken: text('host_token').notNull(),
  title: text('title').notNull().default('Ψηφιακός Κόσμος'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const players = pgTable('players', {
  id: text('id').primaryKey(),
  gameId: integer('game_id').notNull(),
  name: varchar('name', { length: 40 }).notNull(),
  score: integer('score').notNull().default(0),
  correct: integer('correct').notNull().default(0),
  answered: integer('answered').notNull().default(0),
  streak: integer('streak').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export const answers = pgTable(
  'answers',
  {
    playerId: text('player_id').notNull(),
    questionIndex: integer('question_index').notNull(),
    isCorrect: boolean('is_correct').notNull(),
    points: integer('points').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.playerId, t.questionIndex] })],
)

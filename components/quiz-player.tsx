'use client'

import Image from 'next/image'
import { useState, useTransition } from 'react'
import { useSWRConfig } from 'swr'
import { ArrowRight, BookOpen, Check, Flame, PartyPopper, X } from 'lucide-react'
import { submitAnswer } from '@/app/actions/game'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Illustration = { src: string; alt: string }
type PublicQuestion = { t: { title: string; points: string[]; image: Illustration }; q: string; o: string[]; img: Illustration }

type Feedback = { selected: number; correctIndex: number; isCorrect: boolean; explanation: string; points: number }

export function QuizPlayer({
  code,
  questions,
  answeredIndices,
  initialScore,
  initialStreak,
}: {
  code: string
  questions: PublicQuestion[]
  answeredIndices: number[]
  initialScore: number
  initialStreak: number
}) {
  const { mutate } = useSWRConfig()
  const [answered, setAnswered] = useState(() => new Set(answeredIndices))
  const [current, setCurrent] = useState(() => firstUnanswered(questions.length, new Set(answeredIndices)))
  const [score, setScore] = useState(initialScore)
  const [streak, setStreak] = useState(initialStreak)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const done = current === -1
  const question = done ? null : questions[current]

  function choose(optionIndex: number) {
    if (feedback || pending || done) return
    setError(null)
    startTransition(async () => {
      const res = await submitAnswer(code, current, optionIndex)
      if (!res.ok) {
        setError(res.error)
        return
      }
      setFeedback({
        selected: optionIndex,
        correctIndex: res.correctIndex,
        isCorrect: res.isCorrect,
        explanation: res.explanation,
        points: res.points,
      })
      setScore(res.score)
      setStreak(res.streak)
      setAnswered((prev) => new Set(prev).add(current))
      mutate(`/api/games/${code}/leaderboard`)
    })
  }

  function next() {
    const nextAnswered = new Set(answered)
    setFeedback(null)
    setCurrent(firstUnanswered(questions.length, nextAnswered))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 items-center gap-1" aria-label={`Πρόοδος: ${answered.size} από ${questions.length}`}>
          {questions.map((_, i) => (
            <span
              key={i}
              className={cn('h-1.5 flex-1 rounded-full', answered.has(i) ? 'bg-primary' : i === current ? 'bg-accent' : 'bg-muted')}
            />
          ))}
        </div>
        <div className="flex items-center gap-3 font-mono text-sm">
          {streak >= 2 && (
            <span className="flex items-center gap-1 text-accent">
              <Flame className="size-4" aria-hidden="true" />
              {streak}
            </span>
          )}
          <span className="rounded-md bg-primary/15 px-2 py-1 font-bold text-primary tabular-nums">{score} πόντοι</span>
        </div>
      </div>

      {done ? (
        <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-10 text-center">
          <PartyPopper className="size-10 text-primary" aria-hidden="true" />
          <h2 className="text-2xl font-bold">Τέλος παιχνιδιού!</h2>
          <p className="text-muted-foreground">
            Συγκέντρωσες <span className="font-mono font-bold text-primary">{score}</span> πόντους. Δες τη θέση σου στην
            κατάταξη.
          </p>
        </div>
      ) : (
        question && (
          <section aria-labelledby="question-title" className="flex flex-col gap-5 rounded-xl border bg-card p-5 md:p-7">
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Ερώτηση {current + 1} / {questions.length}
            </p>
            <aside
              aria-labelledby="theory-title"
              className="flex flex-col gap-3 rounded-lg border border-accent/40 bg-accent/10 p-4"
            >
              <h3 id="theory-title" className="flex items-center gap-2 text-sm font-semibold text-accent">
                <BookOpen className="size-4" aria-hidden="true" />
                Θεωρία: {question.t.title}
              </h3>
              <div className="flex flex-col gap-4 md:flex-row md:items-start">
                <ul className="flex flex-1 list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-foreground/90">
                  {question.t.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <figure className="flex flex-col gap-1.5 md:w-64 md:shrink-0">
                  <Image
                    src={question.t.image.src}
                    alt={question.t.image.alt}
                    width={512}
                    height={288}
                    className="aspect-video w-full rounded-md border border-accent/30 object-cover"
                  />
                  <figcaption className="text-xs leading-relaxed text-muted-foreground">{question.t.image.alt}</figcaption>
                </figure>
              </div>
            </aside>

            <div className="flex items-center gap-4">
              <Image
                src={question.img.src}
                alt={question.img.alt}
                width={160}
                height={160}
                className="size-20 shrink-0 rounded-lg border object-cover md:size-24"
              />
              <h2 id="question-title" className="text-pretty text-xl font-semibold md:text-2xl">
                {question.q}
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {question.o.map((opt, i) => {
                const isCorrect = feedback && i === feedback.correctIndex
                const isWrongPick = feedback && i === feedback.selected && !feedback.isCorrect
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={!!feedback || pending}
                    className={cn(
                      'flex min-h-14 items-center gap-3 rounded-lg border bg-background px-4 py-3 text-left transition-colors',
                      'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none',
                      !feedback && 'hover:border-accent hover:bg-accent/10',
                      isCorrect && 'border-primary bg-primary/15',
                      isWrongPick && 'border-destructive bg-destructive/15',
                      feedback && !isCorrect && !isWrongPick && 'opacity-50',
                    )}
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-xs font-bold">
                      {isCorrect ? <Check className="size-4 text-primary" aria-label="Σωστό" /> : isWrongPick ? <X className="size-4 text-destructive" aria-label="Λάθος" /> : String.fromCharCode(913 + i)}
                    </span>
                    <span>{opt}</span>
                  </button>
                )
              })}
            </div>

            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}

            {feedback && (
              <div
                role="status"
                className={cn(
                  'flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center',
                  feedback.isCorrect ? 'border-primary/40 bg-primary/10' : 'border-destructive/40 bg-destructive/10',
                )}
              >
                <div className="flex flex-1 flex-col gap-1">
                  <p className={cn('font-semibold', feedback.isCorrect ? 'text-primary' : 'text-destructive')}>
                    {feedback.isCorrect ? `Σωστό! +${feedback.points} πόντοι` : 'Λάθος απάντηση'}
                  </p>
                  <p className="text-sm text-muted-foreground">{feedback.explanation}</p>
                </div>
                <Button onClick={next} autoFocus className="sm:self-center">
                  Επόμενη
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Button>
              </div>
            )}
          </section>
        )
      )}
    </div>
  )
}

function firstUnanswered(total: number, answered: Set<number>) {
  for (let i = 0; i < total; i++) if (!answered.has(i)) return i
  return -1
}

import 'server-only'

type Question = { q: string; o: string[]; a: number; e: string }

export const QUESTIONS: Question[] = [
  { q: 'Ποιο από τα παρακάτω είναι αναλογικό μέγεθος;', o: ['Οι σελίδες ενός βιβλίου', 'Η θερμοκρασία του περιβάλλοντος', 'Τα πλήκτρα του πληκτρολογίου', 'Οι μαθητές μιας τάξης'], a: 1, e: 'Η θερμοκρασία μεταβάλλεται συνεχώς και παίρνει άπειρες ενδιάμεσες τιμές.' },
  { q: 'Πόσα bits έχει 1 Byte;', o: ['2', '4', '8', '1.024'], a: 2, e: '1 Byte = 8 bits.' },
  { q: 'Πόσες διαφορετικές τιμές αναπαριστά 1 Byte;', o: ['8', '128', '255', '256'], a: 3, e: '2⁸ = 256 συνδυασμοί (τιμές 0 έως 255).' },
  { q: 'Πόσα Bytes είναι τα 2 KB;', o: ['2.000', '2.048', '1.024', '16.384'], a: 1, e: '2 × 1.024 = 2.048 Bytes.' },
  { q: 'Πόσα pixels έχει μια εικόνα ανάλυσης 800 × 600;', o: ['1.400', '48.000', '480.000', '4.800.000'], a: 2, e: '800 × 600 = 480.000 pixels.' },
  { q: 'Πόσα χρώματα αποδίδει μια εικόνα με βάθος χρώματος 8 bits;', o: ['8', '16', '256', '16.777.216'], a: 2, e: '2⁸ = 256 αποχρώσεις (π.χ. κλίμακα του γκρι).' },
  { q: 'Μέγεθος έγχρωμης (24 bits) εικόνας 10 × 20 pixels;', o: ['200 Bytes', '600 Bytes', '4.800 Bytes', '24 Bytes'], a: 1, e: '200 pixels × 3 Bytes = 600 Bytes.' },
  { q: 'Τι συμβαίνει όταν μεγεθύνουμε υπερβολικά μια εικόνα χαμηλής ανάλυσης;', o: ['Αυξάνεται το βάθος χρώματος', 'Εμφανίζεται πιξέλιασμα', 'Μειώνεται το μέγεθος αρχείου', 'Γίνεται αναλογική'], a: 1, e: 'Τα pixels γίνονται ορατά ως τετράγωνα — πιξέλιασμα (pixelation).' },
]

export const TOTAL_QUESTIONS = QUESTIONS.length

export type PublicQuestion = { q: string; o: string[] }

export function getPublicQuestions(): PublicQuestion[] {
  return QUESTIONS.map(({ q, o }) => ({ q, o }))
}

export const BASE_POINTS = 100
export const STREAK_BONUS = 20
export const MAX_STREAK_BONUS = 100

export function pointsFor(isCorrect: boolean, currentStreak: number) {
  if (!isCorrect) return 0
  return BASE_POINTS + Math.min(currentStreak * STREAK_BONUS, MAX_STREAK_BONUS)
}

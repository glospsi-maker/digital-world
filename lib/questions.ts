import 'server-only'

export type Illustration = { src: string; alt: string }

export type Theory = { title: string; points: string[]; image: Illustration }

type Question = { t: Theory; q: string; o: string[]; a: number; e: string }

const ANALOG_DIGITAL: Theory = {
  title: 'Αναλογικά και ψηφιακά μεγέθη',
  image: { src: '/images/theory/analog-digital.png', alt: 'Ένα συνεχές κύμα (αναλογικό) δίπλα στο ίδιο κύμα σε μορφή σκαλοπατιών (ψηφιακό).' },
  points: [
    'Αναλογικά λέγονται τα μεγέθη που μεταβάλλονται συνεχώς και μπορούν να πάρουν άπειρες ενδιάμεσες τιμές (π.χ. το ύψος του νερού σε μια δεξαμενή, η ένταση του φωτός, το βάρος ενός σώματος).',
    'Ψηφιακά λέγονται τα μεγέθη που παίρνουν συγκεκριμένες, διακριτές τιμές που μπορούμε να μετρήσουμε (π.χ. τα αυτοκίνητα σε ένα πάρκινγκ, τα κουμπιά ενός τηλεχειριστηρίου, η ένδειξη μιας ψηφιακής ζυγαριάς).',
  ],
}

const BIT_BYTE: Theory = {
  title: 'Bit και Byte',
  image: { src: '/images/theory/bit-byte.png', alt: 'Οκτώ κουτάκια, άλλα αναμμένα (1) και άλλα σβηστά (0), που μαζί σχηματίζουν 1 Byte.' },
  points: [
    'Ο υπολογιστής αναπαριστά όλα τα δεδομένα με το δυαδικό σύστημα, δηλαδή μόνο με τα ψηφία 0 και 1.',
    'Το bit (Binary Digit) είναι η μικρότερη μονάδα πληροφορίας και παίρνει την τιμή 0 ή 1.',
    '8 bits σχηματίζουν 1 Byte.',
    'Με n bits μπορούμε να σχηματίσουμε 2ⁿ διαφορετικούς συνδυασμούς (τιμές).',
  ],
}

const UNITS: Theory = {
  title: 'Μονάδες μέτρησης χωρητικότητας',
  image: { src: '/images/theory/units.png', alt: 'Κουτιά αποθήκευσης που μεγαλώνουν διαδοχικά, όπως οι μονάδες KB, MB, GB, TB.' },
  points: [
    '1 Byte = 8 bits',
    '1 KB (Kilobyte) = 2¹⁰ = 1.024 Bytes',
    '1 MB (Megabyte) = 1.024 KB',
    '1 GB (Gigabyte) = 1.024 MB',
    '1 TB (Terabyte) = 1.024 GB',
    'Για να μετατρέψουμε σε μικρότερη μονάδα πολλαπλασιάζουμε με 1.024, ενώ σε μεγαλύτερη διαιρούμε με 1.024.',
  ],
}

const DIGITIZATION: Theory = {
  title: 'Ψηφιοποίηση',
  image: { src: '/images/theory/digitization.png', alt: 'Ο ήχος από ένα μικρόφωνο περνά από μετατροπέα και γίνεται ροή ψηφιακών δεδομένων.' },
  points: [
    'Ο υπολογιστής μπορεί να επεξεργαστεί και να αποθηκεύσει μόνο ψηφιακά δεδομένα (ακολουθίες από 0 και 1).',
    'Η διαδικασία μετατροπής ενός αναλογικού σήματος (π.χ. ήχου, εικόνας) σε ακολουθία από 0 και 1 ονομάζεται ψηφιοποίηση.',
  ],
}

const PIXELS: Theory = {
  title: 'Pixel και ανάλυση εικόνας',
  image: { src: '/images/theory/pixels.png', alt: 'Μεγεθυντικός φακός πάνω σε μια εικόνα που αποκαλύπτει τα τετράγωνα pixels της.' },
  points: [
    'Μια ψηφιακή εικόνα αποτελείται από μικροσκοπικές κουκκίδες, τα pixels (εικονοστοιχεία). Κάθε pixel έχει ένα συγκεκριμένο χρώμα.',
    'Η ανάλυση δίνεται ως πλάτος × ύψος σε pixels (π.χ. 1920 × 1080).',
    'Συνολικά pixels = πλάτος × ύψος.',
    'Όσο μεγαλύτερη η ανάλυση, τόσο περισσότερη λεπτομέρεια έχει η εικόνα. Αν μεγεθύνουμε πολύ μια εικόνα χαμηλής ανάλυσης, τα pixels φαίνονται σαν τετραγωνάκια (πιξέλιασμα).',
  ],
}

const COLOR_DEPTH: Theory = {
  title: 'Βάθος χρώματος',
  image: { src: '/images/theory/color-depth.png', alt: 'Η ίδια εικόνα σε ασπρόμαυρο (1 bit), σε κλίμακα του γκρι (8 bits) και σε πλήρες χρώμα (24 bits).' },
  points: [
    'Βάθος χρώματος είναι ο αριθμός των bits που χρησιμοποιούνται για το χρώμα κάθε pixel.',
    'Πλήθος χρωμάτων = 2^(βάθος χρώματος).',
    'Ασπρόμαυρη εικόνα: 1 bit ανά pixel (0 = μαύρο, 1 = άσπρο).',
    'Κλίμακα του γκρι: 8 bits = 1 Byte ανά pixel.',
    'Έγχρωμη True Color: 24 bits = 3 Bytes ανά pixel (8 bits για Red, 8 για Green, 8 για Blue).',
  ],
}

const IMAGE_SIZE: Theory = {
  title: 'Υπολογισμός μεγέθους εικόνας',
  image: { src: '/images/theory/image-size.png', alt: 'Πλέγμα pixels με πλάτος και ύψος, δίπλα σε αρχεία που μεγαλώνουν σε μέγεθος.' },
  points: [
    'Μέγεθος (σε bits) = πλάτος × ύψος × βάθος χρώματος.',
    'Για να βρούμε το μέγεθος σε Bytes διαιρούμε τα bits με 8.',
    'Βάθος 1 bit → 1/8 Byte ανά pixel, 8 bits → 1 Byte ανά pixel, 24 bits → 3 Bytes ανά pixel.',
    'Όσο αυξάνονται η ανάλυση και το βάθος χρώματος, τόσο καλύτερη γίνεται η ποιότητα αλλά και τόσο μεγαλύτερο το αρχείο.',
  ],
}

export const QUESTIONS: Question[] = [
  { t: ANALOG_DIGITAL, q: 'Ποιο από τα παρακάτω είναι αναλογικό μέγεθος;', o: ['Οι σελίδες ενός βιβλίου', 'Η θερμοκρασία του περιβάλλοντος', 'Τα πλήκτρα του πληκτρολογίου', 'Οι μαθητές μιας τάξης'], a: 1, e: 'Η θερμοκρασία μεταβάλλεται συνεχώς και παίρνει άπειρες ενδιάμεσες τιμές.' },
  { t: BIT_BYTE, q: 'Πόσα bits έχει 1 Byte;', o: ['2', '4', '8', '1.024'], a: 2, e: '1 Byte = 8 bits.' },
  { t: BIT_BYTE, q: 'Πόσες διαφορετικές τιμές αναπαριστά 1 Byte;', o: ['8', '128', '255', '256'], a: 3, e: '2⁸ = 256 συνδυασμοί (τιμές 0 έως 255).' },
  { t: UNITS, q: 'Πόσα Bytes είναι τα 2 KB;', o: ['2.000', '2.048', '1.024', '16.384'], a: 1, e: '2 × 1.024 = 2.048 Bytes.' },
  { t: PIXELS, q: 'Πόσα pixels έχει μια εικόνα ανάλυσης 800 × 600;', o: ['1.400', '48.000', '480.000', '4.800.000'], a: 2, e: '800 × 600 = 480.000 pixels.' },
  { t: COLOR_DEPTH, q: 'Πόσα χρώματα αποδίδει μια εικόνα με βάθος χρώματος 8 bits;', o: ['8', '16', '256', '16.777.216'], a: 2, e: '2⁸ = 256 αποχρώσεις (π.χ. κλίμακα του γκρι).' },
  { t: IMAGE_SIZE, q: 'Μέγεθος έγχρωμης (24 bits) εικόνας 10 × 20 pixels;', o: ['200 Bytes', '600 Bytes', '4.800 Bytes', '24 Bytes'], a: 1, e: '200 pixels × 3 Bytes = 600 Bytes.' },
  { t: PIXELS, q: 'Τι συμβαίνει όταν μεγεθύνουμε υπερβολικά μια εικόνα χαμηλής ανάλυσης;', o: ['Αυξάνεται το βάθος χρώματος', 'Εμφανίζεται πιξέλιασμα', 'Μειώνεται το μέγεθος αρχείου', 'Γίνεται αναλογική'], a: 1, e: 'Τα pixels γίνονται ορατά ως τετράγωνα — πιξέλιασμα (pixelation).' },
  { t: ANALOG_DIGITAL, q: 'Ποιο από τα παρακάτω είναι ψηφιακό μέγεθος;', o: ['Η ανθρώπινη φωνή', 'Η ταχύτητα ενός αυτοκινήτου', 'Οι αριθμοί σε ένα ψηφιακό ρολόι', 'Ο δείκτης ενός αναλογικού ρολογιού'], a: 2, e: 'Τα ψηφιακά μεγέθη παίρνουν διακριτές τιμές, όπως οι αριθμοί ενός ψηφιακού ρολογιού.' },
  { t: DIGITIZATION, q: 'Πώς ονομάζεται η μετατροπή ενός αναλογικού σήματος σε ακολουθία από 0 και 1;', o: ['Συμπίεση', 'Ψηφιοποίηση', 'Ανάλυση', 'Πιξέλιασμα'], a: 1, e: 'Ψηφιοποίηση (digitization): ώστε ο υπολογιστής να μπορεί να το επεξεργαστεί και να το αποθηκεύσει.' },
  { t: BIT_BYTE, q: 'Με ποια ψηφία αναπαριστά ο υπολογιστής όλα τα δεδομένα;', o: ['0 έως 9', '0 και 1', '1 και 2', 'A έως F'], a: 1, e: 'Το δυαδικό σύστημα χρησιμοποιεί μόνο τα ψηφία 0 και 1.' },
  { t: BIT_BYTE, q: 'Ποια είναι η μικρότερη μονάδα μέτρησης πληροφορίας;', o: ['Byte', 'Pixel', 'Bit', 'Kilobyte'], a: 2, e: 'Το bit (Binary Digit) παίρνει την τιμή 0 ή 1.' },
  { t: UNITS, q: 'Πόσα Bytes είναι 1 KB;', o: ['1.000', '1.024', '512', '8'], a: 1, e: '1 KB = 2¹⁰ = 1.024 Bytes.' },
  { t: UNITS, q: 'Πόσα KB είναι 1 MB;', o: ['100', '1.000', '1.024', '2.048'], a: 2, e: '1 MB = 1.024 KB (2²⁰ Bytes).' },
  { t: UNITS, q: 'Ποια μονάδα είναι η μεγαλύτερη;', o: ['Gigabyte (GB)', 'Megabyte (MB)', 'Kilobyte (KB)', 'Terabyte (TB)'], a: 3, e: '1 TB = 1.024 GB — η μεγαλύτερη από τις τέσσερις.' },
  { t: PIXELS, q: 'Τι είναι το pixel (εικονοστοιχείο);', o: ['Μια μονάδα χωρητικότητας', 'Το μικρότερο δομικό στοιχείο μιας ψηφιακής εικόνας', 'Ένα είδος αρχείου εικόνας', 'Ο αριθμός των χρωμάτων μιας εικόνας'], a: 1, e: 'Το pixel είναι μια μικροσκοπική κουκκίδα συγκεκριμένου χρώματος.' },
  { t: COLOR_DEPTH, q: 'Πόσα χρώματα έχει μια ασπρόμαυρη εικόνα με βάθος 1 bit;', o: ['1', '2', '8', '256'], a: 1, e: '2¹ = 2 χρώματα (μαύρο = 0, άσπρο = 1).' },
  { t: COLOR_DEPTH, q: 'Πόσα χρώματα αποδίδει μια έγχρωμη εικόνα True Color (24 bits);', o: ['256', '65.536', '16.777.216', '24'], a: 2, e: '2²⁴ = 16.777.216 χρώματα.' },
  { t: COLOR_DEPTH, q: 'Πόσα Bytes χρειάζεται κάθε pixel μιας έγχρωμης εικόνας 24 bits;', o: ['1', '3', '8', '24'], a: 1, e: '24 ÷ 8 = 3 Bytes (8 Red + 8 Green + 8 Blue).' },
  { t: IMAGE_SIZE, q: 'Μέγεθος ασπρόμαυρης (1 bit) εικόνας 100 × 80 pixels;', o: ['8.000 Bytes', '800 Bytes', '1.000 Bytes', '100 Bytes'], a: 2, e: '8.000 pixels × 1 bit = 8.000 bits ÷ 8 = 1.000 Bytes.' },
  { t: IMAGE_SIZE, q: 'Μέγεθος εικόνας κλίμακας του γκρι (8 bits) 100 × 50 pixels;', o: ['5.000 Bytes', '625 Bytes', '15.000 Bytes', '40.000 Bytes'], a: 0, e: '5.000 pixels × 1 Byte = 5.000 Bytes.' },
  { t: IMAGE_SIZE, q: 'Τι συμβαίνει όταν αυξάνουμε την ανάλυση και το βάθος χρώματος μιας εικόνας;', o: ['Χειρότερη ποιότητα, μικρότερο αρχείο', 'Καλύτερη ποιότητα, μεγαλύτερο αρχείο', 'Καλύτερη ποιότητα, μικρότερο αρχείο', 'Τίποτα δεν αλλάζει'], a: 1, e: 'Περισσότερη λεπτομέρεια και ρεαλιστικά χρώματα, αλλά και μεγαλύτερο μέγεθος αρχείου.' },
]

export const TOTAL_QUESTIONS = QUESTIONS.length

const IMG = {
  thermometer: { src: '/images/questions/thermometer.png', alt: 'Θερμόμετρο υγρού και αναλογικό ρολόι.' },
  clock: { src: '/images/questions/digital-clock.png', alt: 'Ψηφιακό ξυπνητήρι με φωτεινή οθόνη.' },
  chip: { src: '/images/questions/binary-chip.png', alt: 'Επεξεργαστής με διακόπτες αναμμένους (1) και σβηστούς (0).' },
  storage: { src: '/images/questions/storage.png', alt: 'Στικάκι USB, κάρτα μνήμης και εξωτερικός σκληρός δίσκος.' },
  monitor: { src: '/images/questions/pixel-monitor.png', alt: 'Οθόνη υπολογιστή που δείχνει μια εικόνα με εμφανή pixels.' },
  rgb: { src: '/images/questions/rgb-palette.png', alt: 'Κόκκινο, πράσινο και μπλε φως που αναμειγνύονται.' },
  photo: { src: '/images/questions/photo-file.png', alt: 'Αρχείο φωτογραφίας πάνω σε ζυγαριά.' },
  mic: { src: '/images/questions/microphone.png', alt: 'Μικρόφωνο συνδεδεμένο με φορητό υπολογιστή.' },
} satisfies Record<string, Illustration>

const QUESTION_IMAGES: Illustration[] = [
  IMG.thermometer, IMG.chip, IMG.chip, IMG.storage, IMG.monitor, IMG.rgb, IMG.photo, IMG.monitor,
  IMG.clock, IMG.mic, IMG.chip, IMG.chip, IMG.storage, IMG.storage, IMG.storage, IMG.monitor,
  IMG.rgb, IMG.rgb, IMG.rgb, IMG.photo, IMG.photo, IMG.photo,
]

export type PublicQuestion = { t: Theory; q: string; o: string[]; img: Illustration }

export function getPublicQuestions(): PublicQuestion[] {
  return QUESTIONS.map(({ t, q, o }, i) => ({ t, q, o, img: QUESTION_IMAGES[i] ?? t.image }))
}

export const BASE_POINTS = 100
export const STREAK_BONUS = 20
export const MAX_STREAK_BONUS = 100

export function pointsFor(isCorrect: boolean, currentStreak: number) {
  if (!isCorrect) return 0
  return BASE_POINTS + Math.min(currentStreak * STREAK_BONUS, MAX_STREAK_BONUS)
}

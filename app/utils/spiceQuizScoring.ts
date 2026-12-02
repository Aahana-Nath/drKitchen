import { personalityOrder, quizQuestions } from '../data/spiceQuiz'
import type { PersonalityId } from '../data/spiceQuiz'

export type QuizScores = Record<PersonalityId, number>

export function emptyQuizScores(): QuizScores {
  return { 'rasoi-royal': 0, 'mirchi-maverick': 0, 'fresh-zaika': 0, 'masala-alchemist': 0 }
}

export function calculateQuizScores(answers: readonly PersonalityId[]): QuizScores {
  if (answers.length > quizQuestions.length) throw new Error('Too many quiz answers.')
  const scores = emptyQuizScores()
  answers.forEach((answer, index) => {
    const question = quizQuestions[index]
    if (!question || !question.options.some(option => option.personality === answer)) {
      throw new Error(`Invalid answer for question ${index + 1}.`)
    }
    scores[answer] += question.weight
  })
  return scores
}

export function resolveQuizWinner(scores: QuizScores, counts: QuizScores, firstAnswer: PersonalityId): PersonalityId {
  const highest = Math.max(...personalityOrder.map(id => scores[id]))
  const tied = personalityOrder.filter(id => scores[id] === highest)
  if (tied.includes(firstAnswer)) return firstAnswer
  // Stable configuration order is the final fallback when answer counts also tie.
  return tied.reduce((winner, id) => counts[id] > counts[winner] ? id : winner, tied[0]!)
}

export function calculateQuizResult(answers: readonly PersonalityId[]) {
  if (answers.length !== quizQuestions.length) throw new Error('Answer every question before calculating a result.')
  const scores = calculateQuizScores(answers)
  const counts = emptyQuizScores()
  answers.forEach(answer => counts[answer]++)
  return { personalityId: resolveQuizWinner(scores, counts, answers[0]!), scores }
}

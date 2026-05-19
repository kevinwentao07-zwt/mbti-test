import { create } from 'zustand'
import type { AnswerMap, MBTIResult, QuizPhase } from '../types'
import { calculateResult } from '../data/scoring'
import { questionsQuick } from '../data/questions-quick'
import { questionsDeep } from '../data/questions-deep'

interface QuizState {
  phase: QuizPhase
  currentIndex: number
  answers: AnswerMap
  result: MBTIResult | null
  isCompleted: boolean
  showDeepModal: boolean

  // Actions
  setAnswer: (questionId: number, answer: 'A' | 'B') => void
  goNext: () => void
  goPrev: () => void
  acceptDeepTest: () => void
  skipDeepTest: () => void
  finishQuiz: () => void
  resetQuiz: () => void
  dismissDeepModal: () => void
}

export const useQuizStore = create<QuizState>((set, get) => ({
  phase: 'quick',
  currentIndex: 0,
  answers: {},
  result: null,
  isCompleted: false,
  showDeepModal: false,

  setAnswer: (questionId, answer) => {
    set(state => ({
      answers: { ...state.answers, [questionId]: answer },
    }))
  },

  goNext: () => {
    const { phase, currentIndex, answers } = get()
    const questions = phase === 'quick' ? questionsQuick : questionsDeep
    const currentQ = questions[currentIndex]

    // Must answer current question first
    if (!answers[currentQ.id]) return

    const isLast = currentIndex === questions.length - 1

    if (isLast) {
      if (phase === 'quick') {
        // Show modal to ask for deep test
        set({ showDeepModal: true })
      } else {
        // Deep test done
        get().finishQuiz()
      }
    } else {
      set({ currentIndex: currentIndex + 1 })
    }
  },

  goPrev: () => {
    const { currentIndex, phase } = get()
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1 })
    } else if (phase === 'deep') {
      // Go back to quick test last question
      set({ phase: 'quick', currentIndex: questionsQuick.length - 1 })
    }
  },

  acceptDeepTest: () => {
    set({
      showDeepModal: false,
      phase: 'deep',
      currentIndex: 0,
    })
  },

  skipDeepTest: () => {
    set({ showDeepModal: false })
    get().finishQuiz()
  },

  dismissDeepModal: () => {
    set({ showDeepModal: false })
  },

  finishQuiz: () => {
    const { answers, phase } = get()
    const result = calculateResult(answers, phase)
    set({ result, isCompleted: true })
  },

  resetQuiz: () => {
    set({
      phase: 'quick',
      currentIndex: 0,
      answers: {},
      result: null,
      isCompleted: false,
      showDeepModal: false,
    })
  },
}))

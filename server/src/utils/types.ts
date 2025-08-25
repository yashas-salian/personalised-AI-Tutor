export interface User {
  id: string
  name: string
  email: string
  class: string
}

export interface ApiResponse<T = any> {
  success: boolean
  message?: string
  data?: T
  error?: string
}

export interface TestResult {
  score: number
  correctAnswers: number
  totalQuestions: number
  answers: ProcessedAnswer[]
  progressUpdate: ProgressUpdate
}

export interface ProcessedAnswer {
  questionId: string
  answer: string
  isCorrect: boolean
  correctAnswer: string
  explanation?: string
}

export interface ProgressUpdate {
  status: string
  shouldPromote: boolean
  needsPractice: boolean
  shouldDemote: boolean
  score: number
  attempt: number
}
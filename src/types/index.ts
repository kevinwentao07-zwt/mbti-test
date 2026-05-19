// ===================== MBTI 核心类型 =====================

export type MBTIType =
  | 'INTJ' | 'INTP' | 'ENTJ' | 'ENTP'
  | 'INFJ' | 'INFP' | 'ENFJ' | 'ENFP'
  | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
  | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP'

export type MBTIGroup = 'NT' | 'NF' | 'SJ' | 'SP'

export type Dimension = 'E/I' | 'S/N' | 'T/F' | 'J/P'

export type QuizPhase = 'quick' | 'deep'

// ===================== 问卷相关 =====================

export interface Question {
  id: number
  dim: Dimension
  q: string
  A: string
  B: string
}

export type AnswerValue = 'A' | 'B'

export type AnswerMap = Record<number, AnswerValue>

// ===================== 计分结果 =====================

export interface DimensionScore {
  /** -10 ~ +10，正负决定倾向方向 */
  score: number
  /** 0~100，表示倾向强度百分比 */
  percentage: number
  /** 胜出方向字母 */
  winner: string
  /** 劣势方向字母 */
  loser: string
  /** 胜出百分比（用于展示 E 30% ↔ I 70%） */
  winnerPct: number
  loserPct: number
}

export interface MBTIResult {
  type: MBTIType
  phase: QuizPhase
  scores: {
    EI: DimensionScore
    SN: DimensionScore
    TF: DimensionScore
    JP: DimensionScore
  }
  completedAt: string
}

// ===================== 人格类型数据 =====================

export interface CareerItem {
  title: string
  description: string
  icon: string
}

export interface DailyScene {
  scene: '工作' | '恋爱' | '社交' | '压力'
  items: string[]
}

export interface CompatibilityEntry {
  type: MBTIType
  level: 'best' | 'good' | 'neutral' | 'challenge'
  description: string
}

export interface PersonalityTypeData {
  type: MBTIType
  group: MBTIGroup
  name: string
  englishName: string
  tagline: string
  emoji: string
  color: string
  gradientFrom: string
  gradientTo: string
  traits: string[]
  overview: string
  strengths: string[]
  weaknesses: string[]
  growthTips: string[]
  careers: CareerItem[]
  avoidCareers: string[]
  dailyLife: DailyScene[]
  compatibility: CompatibilityEntry[]
}

// ===================== 用户与历史 =====================

export interface User {
  id: string
  username: string
  email: string
  passwordHash: string
  createdAt: string
}

export interface HistoryRecord {
  id: string
  userId: string
  result: MBTIResult
  note?: string
}

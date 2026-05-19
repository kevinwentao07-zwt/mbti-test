import type { AnswerMap, DimensionScore, MBTIResult, MBTIType, QuizPhase } from '../types'
import {
  DEEP_E_A, DEEP_E_B,
  DEEP_S_A, DEEP_N_A,
  DEEP_T_A, DEEP_T_B,
  DEEP_J_A, DEEP_J_B,
} from './questions-deep'

// ===================== 快速版（26题）计分 =====================

/** E答案映射（quick版） */
const QUICK_E: Record<number, 'A' | 'B'> = { 1:'A', 2:'B', 3:'A', 4:'A', 5:'A', 6:'B' }
/** I答案映射（quick版） */
const QUICK_I: Record<number, 'A' | 'B'> = { 1:'B', 2:'A', 3:'B', 4:'B', 5:'B', 6:'A' }

/** S答案映射（quick版） */
const QUICK_S: Record<number, 'A' | 'B'> = { 7:'A', 8:'A', 9:'A', 10:'A', 11:'A', 12:'B', 13:'A' }
/** N答案映射（quick版） */
const QUICK_N: Record<number, 'A' | 'B'> = { 7:'B', 8:'B', 9:'B', 10:'B', 11:'B', 12:'A', 13:'B' }

/** T答案映射（quick版） */
const QUICK_T: Record<number, 'A' | 'B'> = { 14:'B', 15:'B', 16:'B', 17:'A', 18:'A', 19:'A' }
/** F答案映射（quick版） */
const QUICK_F: Record<number, 'A' | 'B'> = { 14:'A', 15:'A', 16:'A', 17:'B', 18:'B', 19:'B' }

/** J答案映射（quick版） */
const QUICK_J: Record<number, 'A' | 'B'> = { 20:'A', 21:'B', 22:'A', 23:'A', 24:'A', 25:'A', 26:'B' }
/** P答案映射（quick版） */
const QUICK_P: Record<number, 'A' | 'B'> = { 20:'B', 21:'A', 22:'B', 23:'B', 24:'B', 25:'B', 26:'A' }

/**
 * 计算单个维度得分
 * @param score  原始分（正/负）
 * @param posLetter 正分对应字母
 * @param negLetter 负分对应字母
 */
function buildDimensionScore(rawScore: number, posLetter: string, negLetter: string): DimensionScore {
  const winner = rawScore >= 0 ? posLetter : negLetter
  const loser  = rawScore >= 0 ? negLetter : posLetter
  const absScore = Math.abs(rawScore)
  // 将 0~10 映射到 50%~100%
  const winnerPct = Math.round(50 + absScore * 5)
  const loserPct  = 100 - winnerPct
  return {
    score: rawScore,
    percentage: absScore * 10,
    winner,
    loser,
    winnerPct,
    loserPct,
  }
}

// ===================== 快速版计分 =====================

function scoreEI_quick(answers: AnswerMap): DimensionScore {
  let e = 0, i = 0
  const ids = [1,2,3,4,5,6]
  for (const id of ids) {
    const ans = answers[id]
    if (!ans) continue
    if (ans === QUICK_E[id]) e++
    else if (ans === QUICK_I[id]) i++
  }
  const raw = (i - e) / 6 * 10   // 正→I  负→E
  return buildDimensionScore(raw, 'I', 'E')
}

function scoreSN_quick(answers: AnswerMap): DimensionScore {
  let s = 0, n = 0
  const ids = [7,8,9,10,11,12,13]
  for (const id of ids) {
    const ans = answers[id]
    if (!ans) continue
    if (ans === QUICK_S[id]) s++
    else if (ans === QUICK_N[id]) n++
  }
  const raw = (s - n) / 7 * 10   // 正→S  负→N
  return buildDimensionScore(raw, 'S', 'N')
}

function scoreTF_quick(answers: AnswerMap): DimensionScore {
  let t = 0, f = 0
  const ids = [14,15,16,17,18,19]
  for (const id of ids) {
    const ans = answers[id]
    if (!ans) continue
    if (ans === QUICK_T[id]) t++
    else if (ans === QUICK_F[id]) f++
  }
  const raw = (t - f) / 6 * 10   // 正→T  负→F
  return buildDimensionScore(raw, 'T', 'F')
}

function scoreJP_quick(answers: AnswerMap): DimensionScore {
  let j = 0, p = 0
  const ids = [20,21,22,23,24,25,26]
  for (const id of ids) {
    const ans = answers[id]
    if (!ans) continue
    if (ans === QUICK_J[id]) j++
    else if (ans === QUICK_P[id]) p++
  }
  const raw = (p - j) / 7 * 10   // 正→P  负→J
  return buildDimensionScore(raw, 'P', 'J')
}

// ===================== 深度版计分（93题） =====================

function scoreEI_deep(answers: AnswerMap): DimensionScore {
  let e = 0, i = 0
  for (const [idStr, ans] of Object.entries(answers)) {
    const id = Number(idStr)
    if (DEEP_E_A.has(id) && ans === 'A') { e++; continue }
    if (DEEP_E_B.has(id) && ans === 'B') { e++; continue }
    // I分：非E分的EI维度题
    const isEIdim = DEEP_E_A.has(id) || DEEP_E_B.has(id)
    if (isEIdim) {
      // 如果这道题属于 EI 维度但没计 E，则计 I
      if (DEEP_E_A.has(id) && ans === 'B') i++
      else if (DEEP_E_B.has(id) && ans === 'A') i++
    }
  }
  const raw = (i - e) / 21 * 10
  return buildDimensionScore(raw, 'I', 'E')
}

function scoreSN_deep(answers: AnswerMap): DimensionScore {
  let s = 0, n = 0
  for (const [idStr, ans] of Object.entries(answers)) {
    const id = Number(idStr)
    if (DEEP_S_A.has(id) && ans === 'A') { s++; continue }
    if (DEEP_N_A.has(id) && ans === 'A') { n++; continue }
    // B分反向
    if (DEEP_S_A.has(id) && ans === 'B') { n++ }
    if (DEEP_N_A.has(id) && ans === 'B') { s++ }
  }
  const raw = (s - n) / 26 * 10
  return buildDimensionScore(raw, 'S', 'N')
}

function scoreTF_deep(answers: AnswerMap): DimensionScore {
  let t = 0, f = 0
  for (const [idStr, ans] of Object.entries(answers)) {
    const id = Number(idStr)
    if (DEEP_T_A.has(id) && ans === 'A') { t++; continue }
    if (DEEP_T_B.has(id) && ans === 'B') { t++; continue }
    if (DEEP_T_A.has(id) && ans === 'B') { f++ }
    if (DEEP_T_B.has(id) && ans === 'A') { f++ }
  }
  const raw = (t - f) / 24 * 10
  return buildDimensionScore(raw, 'T', 'F')
}

function scoreJP_deep(answers: AnswerMap): DimensionScore {
  let j = 0, p = 0
  for (const [idStr, ans] of Object.entries(answers)) {
    const id = Number(idStr)
    if (DEEP_J_A.has(id) && ans === 'A') { j++; continue }
    if (DEEP_J_B.has(id) && ans === 'B') { j++; continue }
    if (DEEP_J_A.has(id) && ans === 'B') { p++ }
    if (DEEP_J_B.has(id) && ans === 'A') { p++ }
  }
  const raw = (p - j) / 22 * 10
  return buildDimensionScore(raw, 'P', 'J')
}

// ===================== 主入口 =====================

export function calculateResult(answers: AnswerMap, phase: QuizPhase): MBTIResult {
  let EI: DimensionScore
  let SN: DimensionScore
  let TF: DimensionScore
  let JP: DimensionScore

  if (phase === 'quick') {
    EI = scoreEI_quick(answers)
    SN = scoreSN_quick(answers)
    TF = scoreTF_quick(answers)
    JP = scoreJP_quick(answers)
  } else {
    EI = scoreEI_deep(answers)
    SN = scoreSN_deep(answers)
    TF = scoreTF_deep(answers)
    JP = scoreJP_deep(answers)
  }

  const type = `${EI.winner}${SN.winner}${TF.winner}${JP.winner}` as MBTIType

  return {
    type,
    phase,
    scores: { EI, SN, TF, JP },
    completedAt: new Date().toISOString(),
  }
}

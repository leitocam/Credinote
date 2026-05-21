import type { ScoreResult, ScoreInputs } from './scoring'

export interface ScoreRecord {
  id: string
  timestamp: string
  address: string
  isDemoMode: boolean
  score: ScoreResult
  inputs: Pick<ScoreInputs, 'ethBalance' | 'monthlyIncome' | 'stakingEth' | 'walletAgeMons' | 'defiInteractions'>
  proofHash: string
  ipfsCid?: string
}

const KEY = 'credinote_score_history'
const MAX = 20

export function loadHistory(): ScoreRecord[] {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') } catch { return [] }
}

export function saveScore(record: Omit<ScoreRecord, 'id' | 'timestamp'>): ScoreRecord {
  const full: ScoreRecord = { ...record, id: crypto.randomUUID(), timestamp: new Date().toISOString() }
  localStorage.setItem(KEY, JSON.stringify([full, ...loadHistory()].slice(0, MAX)))
  return full
}

export function updateCid(id: string, ipfsCid: string): void {
  localStorage.setItem(KEY, JSON.stringify(
    loadHistory().map(r => r.id === id ? { ...r, ipfsCid } : r)
  ))
}

export function clearHistory(): void {
  localStorage.removeItem(KEY)
}

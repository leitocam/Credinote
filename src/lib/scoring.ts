export interface ScoreInputs {
  ethBalance: number
  monthlyIncome: number
  stakingEth: number
  walletAgeMons: number
  defiInteractions: number
  w1: number
  w2: number
  w3: number
  volatility: number
}

export interface ScoreResult {
  onChainScore: number
  offChainScore: number
  collateralScore: number
  deltaRisk: number
  totalCrediScore: number
  riskGrade: string
  recommendation: string
  confidence: number
  nw1: number
  nw2: number
  nw3: number
}

export function calculateScore(inputs: ScoreInputs): ScoreResult {
  const { ethBalance, monthlyIncome, stakingEth, walletAgeMons, defiInteractions, w1, w2, w3, volatility } = inputs

  const total = w1 + w2 + w3
  const nw1 = total > 0 ? w1 / total : 0.4
  const nw2 = total > 0 ? w2 / total : 0.5
  const nw3 = total > 0 ? w3 / total : 0.1

  // On-chain: ETH balance (main driver) + wallet maturity + DeFi activity
  const onChainRaw = Math.min(350, ethBalance * 150 + 200 + walletAgeMons * 0.5 + defiInteractions * 2)
  // Off-chain: income + platform activity bonus
  const offChainRaw = Math.min(420, monthlyIncome * 0.3 + 300)
  // Collateral: staking position
  const collateralRaw = Math.min(80, stakingEth * 100)
  // Risk penalizer
  const deltaRisk = Math.round(volatility * 50)

  const onChainScore = Math.round(onChainRaw * (nw1 / 0.4))
  const offChainScore = Math.round(offChainRaw * (nw2 / 0.5))
  const collateralScore = Math.round(collateralRaw * (nw3 / 0.1))

  const totalCrediScore = Math.min(
    850,
    Math.max(0, onChainScore + offChainScore + collateralScore - deltaRisk)
  )

  const { grade, recommendation, confidence } = getRiskGrade(totalCrediScore)

  return {
    onChainScore,
    offChainScore,
    collateralScore,
    deltaRisk,
    totalCrediScore,
    riskGrade: grade,
    recommendation,
    confidence,
    nw1,
    nw2,
    nw3,
  }
}

export function getRiskGrade(score: number): {
  grade: string
  recommendation: string
  confidence: number
} {
  if (score >= 750) return { grade: 'A',  recommendation: 'APPROVED',       confidence: 0.97 }
  if (score >= 700) return { grade: 'A-', recommendation: 'APPROVED',       confidence: 0.91 }
  if (score >= 650) return { grade: 'B+', recommendation: 'CONDITIONAL',    confidence: 0.82 }
  if (score >= 600) return { grade: 'B',  recommendation: 'CONDITIONAL',    confidence: 0.74 }
  if (score >= 550) return { grade: 'B-', recommendation: 'MANUAL_REVIEW',  confidence: 0.63 }
  if (score >= 400) return { grade: 'C',  recommendation: 'MANUAL_REVIEW',  confidence: 0.45 }
  return              { grade: 'D',  recommendation: 'REJECTED',       confidence: 0.28 }
}

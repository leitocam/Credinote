import type { ScoreResult } from '../../lib/scoring'
import type { DashboardState } from './Dashboard'
import ScoreGauge from './ScoreGauge'
import JsonOutput from './JsonOutput'

interface Props {
  score: ScoreResult
  address: `0x${string}` | undefined
  state: DashboardState
  ethBalance: number
}

function buildApiResponse(score: ScoreResult, address: string | undefined, state: DashboardState, ethBalance: number) {
  const now = new Date().toISOString()
  const reqId = 'req_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36)
  const approved = score.totalCrediScore >= 700

  const dataSources = {
    on_chain: ['ethereum_balance', 'wallet_age', 'defi_interactions'],
    off_chain: [
      'income_oracle',
      ...(state.ecommerceActive ? ['ecommerce_platform'] : []),
    ],
    collateral: state.stakingEth > 0 ? ['eth_staking'] : [],
  }

  return {
    protocol: 'CrediNode Zk-Oracle v1.0',
    timestamp: now,
    request_id: reqId,
    status: approved ? 'Verified' : 'Reviewed',
    did: address ? `did:ethr:${address}` : 'did:ethr:0x0000',
    network: 'sepolia',
    zk_proof: {
      valid: state.zkProofState === 'verified',
      proof_hash: state.zkProofState === 'verified'
        ? state.zkProofHash
        : null,
      generated_at: state.zkProofState === 'verified' ? now : null,
    },
    wallet: {
      eth_balance: parseFloat(ethBalance.toFixed(4)),
      age_months: state.walletAgeMons,
      defi_interactions: state.defiInteractions,
    },
    metrics: {
      on_chain_score: score.onChainScore,
      off_chain_score: score.offChainScore,
      collateral_score: score.collateralScore,
      delta_risk_penalty: score.deltaRisk,
      total_crediscore: score.totalCrediScore,
      max_possible: 850,
    },
    risk_assessment: {
      grade: score.riskGrade,
      recommendation: score.recommendation,
      confidence: score.confidence,
      threshold: 700,
    },
    data_sources: dataSources,
    bank_parameters: {
      w1_onchain_weight: parseFloat(score.nw1.toFixed(2)),
      w2_offchain_weight: parseFloat(score.nw2.toFixed(2)),
      w3_collateral_weight: parseFloat(score.nw3.toFixed(2)),
      delta_risk_factor: parseFloat(state.volatility.toFixed(2)),
    },
  }
}

export default function ScorePanel({ score, address, state, ethBalance }: Props) {
  const approved = score.totalCrediScore >= 700
  const glowClass = approved ? 'glow-green' : 'glow-amber'

  const apiResponse = buildApiResponse(score, address, state, ethBalance)

  const breakdown = [
    { label: 'On-Chain Score',    value: score.onChainScore,   color: '#38BDF8', max: 350 },
    { label: 'Off-Chain Score',   value: score.offChainScore,  color: '#818cf8', max: 420 },
    { label: 'Colateral Score',   value: score.collateralScore, color: '#6EE7B7', max: 80  },
    { label: 'Δ Risk Penalty',    value: -score.deltaRisk,     color: '#f87171', max: 0   },
  ]

  return (
    <div className="space-y-4">
      {/* Score card */}
      <div
        className={`bg-surface border border-border rounded-xl p-6 transition-all duration-500 ${glowClass}`}
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Gauge */}
          <div className="shrink-0">
            <ScoreGauge
              score={score.totalCrediScore}
              grade={score.riskGrade}
              approved={approved}
            />
          </div>

          {/* Score breakdown */}
          <div className="w-full space-y-3">
            <h3 className="text-[10px] font-semibold text-slate-600 uppercase tracking-[0.12em] mb-3">
              Desglose del Score
            </h3>
            {breakdown.map(item => (
              <div key={item.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">{item.label}</span>
                  <span className="font-mono" style={{ color: item.color }}>
                    {item.value > 0 ? '+' : ''}{item.value}
                  </span>
                </div>
                {item.max > 0 && (
                  <div className="h-1 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, (item.value / item.max) * 100)}%`,
                        background: item.color,
                        boxShadow: `0 0 6px ${item.color}60`,
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
            <div className="border-t border-border pt-2 flex justify-between text-sm font-semibold">
              <span className="text-slate-300">Total CrediScore</span>
              <span
                className="font-mono"
                style={{ color: approved ? '#6EE7B7' : '#F59E0B' }}
              >
                {score.totalCrediScore} / 850
              </span>
            </div>

            {/* ZK Proof status */}
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono ${
              state.zkProofState === 'verified'
                ? 'bg-accent-green/10 border-accent-green/30 text-accent-green'
                : state.zkProofState === 'generating'
                ? 'bg-accent/10 border-accent/30 text-accent'
                : 'bg-border/40 border-border text-slate-600'
            }`}>
              {state.zkProofState === 'verified' && <span>✓</span>}
              {state.zkProofState === 'generating' && (
                <svg className="animate-spin w-3 h-3" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                  <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              )}
              {state.zkProofState === 'idle' && <span>○</span>}
              <span>
                ZK-Proof:{' '}
                {state.zkProofState === 'verified'
                  ? `${state.zkProofHash.slice(0, 18)}...`
                  : state.zkProofState === 'generating'
                  ? 'Generando...'
                  : 'Pendiente — pulsa el botón'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* JSON Output */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <JsonOutput json={apiResponse} />
      </div>
    </div>
  )
}

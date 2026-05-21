import { useState, useMemo, useEffect } from 'react'
import { useAccount, useBalance, useChainId } from 'wagmi'
import { calculateScore } from '../../lib/scoring'
import { fetchOnChainData } from '../../lib/onchain'
import { loadHistory, saveScore, updateCid, clearHistory, type ScoreRecord } from '../../lib/history'
import { pinScoreToPinata } from '../../lib/ipfs'
import DataPanel from './DataPanel'
import ScorePanel from './ScorePanel'
import ScoreHistory from './ScoreHistory'

export interface DashboardState {
  monthlyIncome: number
  stakingEth: number
  walletAgeMons: number
  defiInteractions: number
  ecommerceActive: boolean
  w1: number
  w2: number
  w3: number
  volatility: number
  zkProofState: 'idle' | 'generating' | 'verified'
  zkProofHash: string
}

const DEMO_ADDRESS = '0x71C7656EC7ab88b098defB751B7401B5f6d8976F' as `0x${string}`
const DEMO_BALANCE = { formatted: '0.8000', symbol: 'ETH' }

interface DashboardProps {
  demoMode?: boolean
  onExitDemo?: () => void
}

export default function Dashboard({ demoMode = false, onExitDemo }: DashboardProps) {
  const { address: realAddress } = useAccount()
  const chainId = useChainId()
  const { data: realBalance } = useBalance({ address: demoMode ? undefined : realAddress })

  const address = demoMode ? DEMO_ADDRESS : realAddress
  const balanceData = demoMode ? DEMO_BALANCE : realBalance

  const [state, setState] = useState<DashboardState>({
    monthlyIncome: 1200,
    stakingEth: 0,
    walletAgeMons: 18,
    defiInteractions: 7,
    ecommerceActive: true,
    w1: 0.4,
    w2: 0.5,
    w3: 0.1,
    volatility: 0,
    zkProofState: 'idle',
    zkProofHash: '',
  })

  const [onChainLoading, setOnChainLoading] = useState(false)
  const [history, setHistory] = useState<ScoreRecord[]>(() => loadHistory())

  // Auto-fill wallet age and DeFi interactions from Alchemy when wallet connects
  useEffect(() => {
    if (!realAddress || demoMode) return
    setOnChainLoading(true)
    fetchOnChainData(realAddress, chainId)
      .then(data => {
        if (data) {
          setState(s => ({ ...s, walletAgeMons: data.walletAgeMons, defiInteractions: data.defiInteractions }))
        }
      })
      .finally(() => setOnChainLoading(false))
  }, [realAddress, chainId, demoMode])

  const ethBalance = parseFloat(balanceData?.formatted ?? '0.8')

  const score = useMemo(() => calculateScore({
    ethBalance,
    monthlyIncome: state.monthlyIncome,
    stakingEth: state.stakingEth,
    walletAgeMons: state.walletAgeMons,
    defiInteractions: state.defiInteractions,
    w1: state.w1,
    w2: state.w2,
    w3: state.w3,
    volatility: state.volatility,
  }), [
    ethBalance, state.monthlyIncome, state.stakingEth, state.walletAgeMons,
    state.defiInteractions, state.w1, state.w2, state.w3, state.volatility,
  ])

  const handleGenerateZkProof = async () => {
    const currentScore = score
    setState(s => ({ ...s, zkProofState: 'generating', zkProofHash: '' }))
    await new Promise(r => setTimeout(r, 2600))
    const hash = '0x' + Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('')
    setState(s => ({ ...s, zkProofState: 'verified', zkProofHash: hash }))

    // Persist to localStorage
    const record = saveScore({
      address: address ?? 'unknown',
      isDemoMode: demoMode,
      score: currentScore,
      inputs: {
        ethBalance,
        monthlyIncome: state.monthlyIncome,
        stakingEth: state.stakingEth,
        walletAgeMons: state.walletAgeMons,
        defiInteractions: state.defiInteractions,
      },
      proofHash: hash,
    })
    setHistory(prev => [record, ...prev])

    // Fire-and-forget IPFS upload — never blocks the UI
    pinScoreToPinata(record, `CrediScore-${record.id}`)
      .then(cid => { if (cid) updateCid(record.id, cid) })
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {demoMode && (
        <div className="mb-4 flex items-center justify-between px-4 py-2.5 rounded-lg bg-accent-amber/10 border border-accent-amber/30 text-xs text-accent-amber">
          <span>
            <span className="font-semibold">MODO DEMO</span>
            {' '}— Datos simulados. Conecta tu wallet para usar datos reales.
          </span>
          <button
            onClick={onExitDemo}
            className="ml-4 underline underline-offset-2 hover:text-white transition-colors shrink-0"
          >
            Salir del demo
          </button>
        </div>
      )}
      <div className="flex flex-col lg:grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2">
          <DataPanel
            address={address}
            balanceData={balanceData}
            isDemoMode={demoMode}
            onChainLoading={onChainLoading}
            state={state}
            setState={setState}
            onGenerateZkProof={handleGenerateZkProof}
          />
        </div>
        <div className="lg:col-span-3">
          <ScorePanel
            score={score}
            address={address}
            state={state}
            ethBalance={ethBalance}
          />
        </div>
      </div>

      {history.length > 0 && (
        <ScoreHistory
          history={history}
          onClear={() => { clearHistory(); setHistory([]) }}
        />
      )}
    </main>
  )
}

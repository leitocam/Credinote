import { type Dispatch, type SetStateAction, type ReactNode } from 'react'
import type { DashboardState } from './Dashboard'

interface BalanceData {
  formatted: string
  symbol: string
}

interface Props {
  address: `0x${string}` | undefined
  balanceData: BalanceData | undefined
  isDemoMode?: boolean
  onChainLoading?: boolean
  state: DashboardState
  setState: Dispatch<SetStateAction<DashboardState>>
  onGenerateZkProof: () => void
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 space-y-3">
      <h3 className="text-[10px] font-semibold text-slate-600 uppercase tracking-[0.12em]">{title}</h3>
      {children}
    </div>
  )
}

function SliderRow({
  label, value, min, max, step, onChange, format,
}: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; format: (v: number) => string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-400">{label}</span>
        <span className="text-xs font-mono text-accent tabular-nums">{format(value)}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full h-1 cursor-pointer rounded-full appearance-none bg-border"
      />
    </div>
  )
}

function DataRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between items-center gap-2">
      <span className="text-xs text-slate-500 shrink-0">{label}</span>
      <span className={`text-xs truncate text-right ${mono ? 'font-mono text-accent' : 'text-slate-200'}`}>
        {value}
      </span>
    </div>
  )
}

export default function DataPanel({ address, balanceData, isDemoMode = false, onChainLoading = false, state, setState, onGenerateZkProof }: Props) {
  const set = <K extends keyof DashboardState>(key: K, value: DashboardState[K]) =>
    setState(s => ({ ...s, [key]: value }))

  const truncated = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '—'
  const balance = balanceData
    ? `${parseFloat(balanceData.formatted).toFixed(4)} ${balanceData.symbol}`
    : '—'

  return (
    <div className="space-y-3">

      {/* Wallet identity */}
      <Section title="Identidad On-Chain">
        {isDemoMode ? (
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-accent-amber/20 text-accent-amber border border-accent-amber/40 tracking-widest">
              DEMO
            </span>
            <span className="text-xs text-slate-500">Datos de ejemplo simulados</span>
          </div>
        ) : null}
        <DataRow label="Wallet Address" value={truncated} mono />
        <DataRow label="Balance ETH" value={balance} />
        <DataRow
          label="DID"
          value={address ? `did:ethr:${address.slice(0, 14)}...` : '—'}
          mono
        />
      </Section>

      {/* On-chain metrics */}
      <Section title={
        onChainLoading
          ? 'Métricas On-Chain — Leyendo blockchain...'
          : import.meta.env.VITE_ALCHEMY_API_KEY
          ? 'Métricas On-Chain — Live ✓'
          : 'Métricas On-Chain (Simuladas)'
      }>
        <SliderRow
          label="Antigüedad de wallet (meses)"
          value={state.walletAgeMons} min={1} max={60} step={1}
          onChange={v => set('walletAgeMons', v)}
          format={v => `${v} meses`}
        />
        <SliderRow
          label="Interacciones DeFi"
          value={state.defiInteractions} min={0} max={50} step={1}
          onChange={v => set('defiInteractions', v)}
          format={v => `${v} txs`}
        />
      </Section>

      {/* Off-chain oracle */}
      <Section title="Flujos Off-Chain (Oráculo)">
        <SliderRow
          label="Ingresos mensuales E-commerce (USD)"
          value={state.monthlyIncome} min={0} max={5000} step={50}
          onChange={v => set('monthlyIncome', v)}
          format={v => `$${v.toLocaleString()}`}
        />
        <div className="flex items-center justify-between pt-0.5">
          <span className="text-xs text-slate-400">Plataforma E-commerce activa</span>
          <button
            onClick={() => set('ecommerceActive', !state.ecommerceActive)}
            className={`relative w-9 h-5 rounded-full transition-colors duration-200 ${
              state.ecommerceActive ? 'bg-accent' : 'bg-border'
            }`}
          >
            <span className={`absolute top-[3px] left-[3px] w-3.5 h-3.5 bg-white rounded-full transition-transform duration-200 ${
              state.ecommerceActive ? 'translate-x-4' : 'translate-x-0'
            }`} />
          </button>
        </div>
      </Section>

      {/* Collateral */}
      <Section title="Colateral (Staking)">
        <SliderRow
          label="ETH en Staking"
          value={state.stakingEth} min={0} max={2} step={0.1}
          onChange={v => set('stakingEth', v)}
          format={v => `${v.toFixed(1)} ETH`}
        />
      </Section>

      {/* Bank parameters */}
      <Section title="Parámetros del Banco B2B">
        <p className="text-[10px] text-slate-700 -mt-1">
          El banco configura los pesos del modelo de riesgo
        </p>
        <SliderRow
          label="w₁ — Peso On-Chain"
          value={state.w1} min={0.05} max={0.85} step={0.05}
          onChange={v => setState(s => ({ ...s, w1: v }))}
          format={v => `${Math.round(v * 100)}%`}
        />
        <SliderRow
          label="w₂ — Peso Off-Chain"
          value={state.w2} min={0.05} max={0.85} step={0.05}
          onChange={v => setState(s => ({ ...s, w2: v }))}
          format={v => `${Math.round(v * 100)}%`}
        />
        <SliderRow
          label="w₃ — Peso Colateral"
          value={state.w3} min={0.05} max={0.5} step={0.05}
          onChange={v => setState(s => ({ ...s, w3: v }))}
          format={v => `${Math.round(v * 100)}%`}
        />
        <SliderRow
          label="Δ — Factor de Volatilidad"
          value={state.volatility} min={0} max={1} step={0.05}
          onChange={v => set('volatility', v)}
          format={v => v === 0 ? 'Ninguna' : v < 0.34 ? 'Baja' : v < 0.67 ? 'Media' : 'Alta'}
        />
      </Section>

      {/* ZK Proof button */}
      <button
        onClick={state.zkProofState === 'idle' ? onGenerateZkProof : undefined}
        disabled={state.zkProofState === 'generating'}
        className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 border ${
          state.zkProofState === 'verified'
            ? 'bg-accent-green/10 border-accent-green/50 text-accent-green cursor-default'
            : state.zkProofState === 'generating'
            ? 'bg-accent/5 border-accent/20 text-accent/40 cursor-not-allowed'
            : 'bg-accent/10 border-accent/30 text-accent hover:bg-accent/20 active:scale-[0.98]'
        }`}
      >
        {state.zkProofState === 'idle' && (
          <span className="flex items-center justify-center gap-2">
            <span>⚡</span>
            Generar ZK-Proof de Solvencia
          </span>
        )}
        {state.zkProofState === 'generating' && (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
              <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Generando prueba ZK...
          </span>
        )}
        {state.zkProofState === 'verified' && (
          <span className="flex items-center justify-center gap-2">
            <span>✓</span>
            ZK-Proof Verificada
          </span>
        )}
      </button>
    </div>
  )
}

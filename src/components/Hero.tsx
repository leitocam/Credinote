import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useEffect, useState } from 'react'
import sinFondoImg from '../assets/SinFondo.png'

const LINES = [
  { delay: 0,    text: '$ credinote init --network sepolia',         color: 'text-accent' },
  { delay: 600,  text: 'Initializing ZK-Oracle engine v1.0...',      color: 'text-slate-500' },
  { delay: 1000, text: 'Loading DID resolver (did:ethr)...',          color: 'text-slate-500' },
  { delay: 1400, text: 'Connecting to off-chain oracle network...',   color: 'text-slate-500' },
  { delay: 1800, text: 'Establishing secure enclave...',              color: 'text-slate-500' },
  { delay: 2200, text: '✓ All systems operational',                    color: 'text-accent-green' },
]

export default function Hero({ onDemoMode }: { onDemoMode: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0)
  const [blink, setBlink] = useState(true)

  useEffect(() => {
    const timers = LINES.map((line, i) =>
      setTimeout(() => setVisibleLines(i + 1), line.delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    const id = setInterval(() => setBlink(b => !b), 530)
    return () => clearInterval(id)
  }, [])

  return (
    <main className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full space-y-8 text-center">

        {/* Brand logo */}
        <div className="flex justify-center">
          <img
            src={sinFondoImg}
            alt="CrediNode Protocol"
            className="h-36 sm:h-44 w-auto select-none"
            style={{
              filter: 'drop-shadow(0 0 18px rgba(56,189,248,0.45)) drop-shadow(0 0 40px rgba(110,231,183,0.18))',
            }}
            draggable={false}
          />
        </div>

        {/* Terminal card */}
        <div className="bg-surface border border-border rounded-xl overflow-hidden text-left">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-surface-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-accent-amber/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-accent-green/60" />
            <span className="ml-3 text-[10px] font-mono text-slate-600 tracking-wider uppercase">
              credinote-zk-oracle — terminal
            </span>
          </div>
          <div className="p-5 font-mono text-sm space-y-1.5 min-h-[168px]">
            {LINES.slice(0, visibleLines).map((line, i) => (
              <p key={i} className={line.color}>
                {line.text}
              </p>
            ))}
            {visibleLines < LINES.length && (
              <p className="text-white">
                <span className={`text-accent ${blink ? 'opacity-100' : 'opacity-0'} transition-opacity`}>█</span>
              </p>
            )}
            {visibleLines >= LINES.length && (
              <p className="text-white mt-2">
                ▶{' '}
                <span className="text-white font-medium">
                  Awaiting user authorization to generate ZK-Proof...
                </span>
                <span className={`text-accent ml-0.5 ${blink ? 'opacity-100' : 'opacity-0'} transition-opacity`}>█</span>
              </p>
            )}
          </div>
        </div>

        {/* Hero text */}
        <div className="space-y-2">
          <p className="text-slate-300 text-base leading-relaxed">
            Simulador de Oráculo — Conecta tu wallet para generar una{' '}
            <span className="text-accent-green font-medium">Prueba de Conocimiento Cero (ZK-Proof)</span>
            {' '}de solvencia.{' '}
            <span className="text-slate-500">Tus datos nunca abandonan tu dispositivo.</span>
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-3">
          <ConnectButton label="Conectar Wallet y Generar Score" />
          <button
            onClick={onDemoMode}
            className="text-sm text-slate-400 hover:text-accent transition-colors duration-150 underline underline-offset-4 decoration-slate-700 hover:decoration-accent"
          >
            Ver demo interactiva sin wallet →
          </button>
          <p className="text-xs text-slate-600">
            Compatible con Sepolia testnet · Infraestructura B2B para banca
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {['ZK-Proofs', 'DID:ethr', 'On-Chain Oracle', 'Off-Chain Oracle', 'API JSON Output'].map(tag => (
            <span
              key={tag}
              className="px-3 py-1 text-[11px] rounded-full text-slate-500 bg-surface border border-border font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </main>
  )
}

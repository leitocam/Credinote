import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import faviconImg from '../assets/Favicon.png'

export default function Header() {
  const { chain } = useAccount()

  return (
    <header className="border-b border-border bg-surface/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={faviconImg}
            alt="CrediNode"
            className="w-9 h-9 rounded-xl"
            style={{ filter: 'drop-shadow(0 0 6px rgba(56,189,248,0.35))' }}
          />
          <div className="flex items-baseline gap-1">
            <span className="text-white font-semibold text-[15px] tracking-tight">CrediNode</span>
            <span className="text-accent font-medium text-[15px] tracking-tight">Protocol</span>
          </div>
          {chain && (
            <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-accent/10 text-accent border border-accent/20 uppercase tracking-wider">
              {chain.name}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            ZK Oracle Online
          </span>
          <ConnectButton />
        </div>
      </div>
    </header>
  )
}

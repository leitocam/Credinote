import { useState } from 'react'
import { useAccount } from 'wagmi'
import Header from './components/Header'
import Hero from './components/Hero'
import Dashboard from './components/Dashboard/Dashboard'

export default function App() {
  const { isConnected } = useAccount()
  const [demoMode, setDemoMode] = useState(false)

  return (
    <div className="min-h-screen bg-bg font-sans">
      <Header />
      {isConnected || demoMode
        ? <Dashboard demoMode={demoMode} onExitDemo={() => setDemoMode(false)} />
        : <Hero onDemoMode={() => setDemoMode(true)} />
      }
    </div>
  )
}

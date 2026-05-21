import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mainnet, sepolia } from 'wagmi/chains'

// Replace with a real WalletConnect project ID from https://cloud.walletconnect.com
// MetaMask (injected) works without a real projectId for local demos.
export const config = getDefaultConfig({
  appName: 'CrediNode Protocol',
  projectId: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'credinote-demo-prototype-2024',
  chains: [sepolia, mainnet],
  ssr: false,
})

declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}

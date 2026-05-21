interface OnChainData {
  walletAgeMons: number
  defiInteractions: number
}

async function alchemyPost(apiKey: string, chainId: number, method: string, params: unknown[]) {
  const net = chainId === 1 ? 'eth-mainnet' : 'eth-sepolia'
  const res = await fetch(`https://${net}.g.alchemy.com/v2/${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  })
  return (await res.json()).result
}

export async function fetchOnChainData(address: string, chainId: number): Promise<OnChainData | null> {
  const apiKey = import.meta.env.VITE_ALCHEMY_API_KEY
  if (!apiKey) return null

  try {
    const [firstTx, defiTxs] = await Promise.all([
      alchemyPost(apiKey, chainId, 'alchemy_getAssetTransfers', [{
        fromBlock: '0x0',
        fromAddress: address,
        order: 'asc',
        maxCount: '0x1',
        withMetadata: true,
        excludeZeroValue: false,
        category: ['external', 'erc20'],
      }]),
      alchemyPost(apiKey, chainId, 'alchemy_getAssetTransfers', [{
        fromBlock: '0x0',
        toAddress: address,
        maxCount: '0x32',
        category: ['erc20'],
      }]),
    ])

    const transfers: Array<{ metadata: { blockTimestamp: string } }> = firstTx?.transfers ?? []
    let walletAgeMons = 1
    if (transfers.length > 0) {
      const firstTs = new Date(transfers[0].metadata.blockTimestamp).getTime()
      walletAgeMons = Math.max(1, Math.round((Date.now() - firstTs) / (1000 * 60 * 60 * 24 * 30)))
    }

    return {
      walletAgeMons: Math.min(60, walletAgeMons),
      defiInteractions: Math.min(50, (defiTxs?.transfers?.length ?? 0) as number),
    }
  } catch {
    return null
  }
}

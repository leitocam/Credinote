export async function pinScoreToPinata(record: object, name: string): Promise<string | null> {
  const jwt = import.meta.env.VITE_PINATA_JWT
  if (!jwt) return null
  try {
    const res = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${jwt}` },
      body: JSON.stringify({ pinataContent: record, pinataMetadata: { name } }),
    })
    if (!res.ok) return null
    return (await res.json()).IpfsHash as string
  } catch {
    return null
  }
}

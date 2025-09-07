import { createConfig, http } from 'wagmi'
import { bsc, bscTestnet } from 'wagmi/chains'
import { injected, walletConnect } from 'wagmi/connectors'

// For now, use a placeholder project ID - you can get a real one from https://cloud.walletconnect.com
const projectId = 'placeholder-project-id'

export const config = createConfig({
  chains: [bsc, bscTestnet],
  connectors: [
    injected(),
    walletConnect({ 
      projectId,
      metadata: {
        name: 'Chain Shards',
        description: 'Tile-matching game with cryptocurrency rewards',
        url: 'https://chainshards.com',
        icons: ['https://chainshards.com/icon.png']
      }
    }),
  ],
  transports: {
    [bsc.id]: http(),
    [bscTestnet.id]: http(),
  },
})
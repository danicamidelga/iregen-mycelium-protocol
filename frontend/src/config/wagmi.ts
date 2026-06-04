import { http, createConfig } from 'wagmi'
import { foundry, mainnet, sepolia } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'

/**
 * Wagmi configuration for the iRegen dashboard.
 *
 * - `foundry` (chainId 31337) targets the local Anvil node used in development.
 * - `sepolia` / `mainnet` are included so the same UI works against testnet/mainnet
 *   once the protocol is deployed.
 *
 * The `injected` connector covers MetaMask and other browser wallets. A
 * WalletConnect connector can be added later by supplying a project id.
 */
export const wagmiConfig = createConfig({
  chains: [foundry, sepolia, mainnet],
  connectors: [injected()],
  transports: {
    [foundry.id]: http('http://127.0.0.1:8545'),
    [sepolia.id]: http(),
    [mainnet.id]: http(),
  },
})

declare module 'wagmi' {
  interface Register {
    config: typeof wagmiConfig
  }
}

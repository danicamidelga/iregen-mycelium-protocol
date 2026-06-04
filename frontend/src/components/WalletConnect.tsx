import { useAccount, useConnect, useDisconnect } from 'wagmi'

function shorten(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`
}

/**
 * Wallet connection control backed by Wagmi's injected connector (MetaMask).
 * Shows a connect button when disconnected and the active account + disconnect
 * action when connected.
 */
export function WalletConnect() {
  const { address, isConnected, chain } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-end leading-tight">
          <span className="font-mono text-sm text-spore">{shorten(address)}</span>
          <span className="text-xs text-emerald-200/50">{chain?.name ?? 'Red desconocida'}</span>
        </div>
        <button
          onClick={() => disconnect()}
          className="rounded-lg border border-mycelium-border bg-mycelium-panel px-3 py-2 text-sm text-emerald-100 transition hover:border-spore/60 hover:text-spore"
        >
          Desconectar
        </button>
      </div>
    )
  }

  const connector = connectors[0]

  return (
    <button
      onClick={() => connector && connect({ connector })}
      disabled={!connector || isPending}
      className="rounded-lg bg-spore px-4 py-2 text-sm font-semibold text-mycelium-bg transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isPending ? 'Conectando…' : 'Conectar Wallet'}
    </button>
  )
}

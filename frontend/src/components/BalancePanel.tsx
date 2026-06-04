import { useMemo } from 'react'
import { useAccount, useReadContract } from 'wagmi'
import { formatUnits } from 'viem'
import { REGEN_TOKEN_ABI, REGEN_TOKEN_ADDRESS } from '../config/contracts'

type BalanceCardProps = {
  label: string
  value: string
  unit: string
  accent: string
  hint?: string
}

function BalanceCard({ label, value, unit, accent, hint }: BalanceCardProps) {
  return (
    <div className="rounded-xl border border-mycelium-border bg-mycelium-panel p-5">
      <div className="text-xs uppercase tracking-wide text-emerald-200/50">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-semibold" style={{ color: accent }}>
          {value}
        </span>
        <span className="text-sm text-emerald-200/60">{unit}</span>
      </div>
      {hint && <div className="mt-1 text-xs text-emerald-200/40">{hint}</div>}
    </div>
  )
}

/**
 * Displays the user's on-chain $REGEN balance and a simulated Fiat balance.
 * The Fiat figure is mocked for now — it will be driven by the triple-entry
 * accounting ledger in a later phase.
 */
export function BalancePanel() {
  const { address, isConnected } = useAccount()

  const { data: rawBalance, isLoading } = useReadContract({
    address: REGEN_TOKEN_ADDRESS,
    abi: REGEN_TOKEN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address) },
  })

  const regenBalance = useMemo(() => {
    if (!isConnected) return '—'
    if (isLoading) return '…'
    if (rawBalance === undefined) return '0.00'
    return Number(formatUnits(rawBalance, 18)).toLocaleString('es-ES', {
      maximumFractionDigits: 2,
    })
  }, [isConnected, isLoading, rawBalance])

  // Mocked simulated Fiat balance (closed-loop economy placeholder).
  const fiatBalance = isConnected ? '2,500.00' : '—'

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <BalanceCard
        label="Saldo $REGEN"
        value={regenBalance}
        unit="REGEN"
        accent="var(--color-spore)"
        hint="Token de utilidad de red (on-chain)"
      />
      <BalanceCard
        label="Saldo Fiat (simulado)"
        value={fiatBalance}
        unit="USD"
        accent="var(--color-nutrient)"
        hint="Mock — contabilidad por partida triple (próxima fase)"
      />
    </div>
  )
}

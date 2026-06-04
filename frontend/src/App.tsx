import { WalletConnect } from './components/WalletConnect'
import { BalancePanel } from './components/BalancePanel'
import { MyceliumCanvas } from './components/MyceliumCanvas'

const CAPITALS = [
  'Social',
  'Material',
  'Financiero',
  'Vivo',
  'Intelectual',
  'Experiencial',
  'Espiritual',
  'Cultural',
]

function App() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-6 py-8">
      <header className="flex flex-col items-start justify-between gap-4 border-b border-mycelium-border pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-emerald-50">
            iRegen <span className="text-spore">·</span> Simulador del Protocolo Micelio
          </h1>
          <p className="mt-1 text-sm text-emerald-200/50">
            Panel de control — economía circular regenerativa gobernada por $REGEN
          </p>
        </div>
        <WalletConnect />
      </header>

      <main className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="flex flex-col gap-4 lg:col-span-1">
          <BalancePanel />
          <div className="rounded-xl border border-mycelium-border bg-mycelium-panel p-5">
            <div className="text-xs uppercase tracking-wide text-emerald-200/50">
              8 Formas de Capital
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {CAPITALS.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-spore-dim/60 bg-spore-dim/10 px-3 py-1 text-xs text-emerald-200/80"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-fungal">
              Red Micelial
            </h2>
            <span className="text-xs text-emerald-200/40">Phaser.js · lienzo interactivo</span>
          </div>
          <div className="flex-1">
            <MyceliumCanvas />
          </div>
        </section>
      </main>

      <footer className="border-t border-mycelium-border pt-4 text-center text-xs text-emerald-200/30">
        Fase 1 — Inicialización del entorno y monedero de utilidad · ReFi · D-MRV (próximamente)
      </footer>
    </div>
  )
}

export default App

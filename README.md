# iRegen · Simulador del Protocolo Micelio

Arquitectura base de **iRegen**, un videojuego de estrategia económica web y
*matchmaking* regenerativo basado en Finanzas Regenerativas (ReFi). El juego
simula un flujo circulatorio de las **8 Formas de Capital** (Social, Material,
Financiero, Vivo, Intelectual, Experiencial, Espiritual y Cultural) usando
dinámicas fúngicas para la redistribución de valor.

La economía es un bucle cerrado gobernado por un token de utilidad de red
(**$REGEN**): las iniciativas gastan tokens para abrir canales de comunicación
con financiadores; los financiadores ganan tokens al aceptar reuniones y los
reinyectan en la red, emulando la redistribución de nutrientes de una red
micelial biológica.

> **Estado: Fase 1 — Inicialización del entorno y monedero de utilidad.**

## Estructura del monorepo

```
iregen-mycelium-protocol/
├── contracts/        # Smart contracts (Solidity + Foundry)
│   ├── src/RegenToken.sol            # Token de utilidad $REGEN (ERC-20 + Ownable + Pausable)
│   ├── test/RegenToken.t.sol         # Tests unitarios y de fuzzing
│   ├── script/DeployRegenToken.s.sol # Script de despliegue local (Anvil)
│   └── foundry.toml
└── frontend/         # Dashboard web (React + TS + Vite)
    ├── src/components/   # WalletConnect, BalancePanel, MyceliumCanvas
    ├── src/config/       # wagmi + direcciones/ABI de contratos
    └── src/game/         # Escena de Phaser (lienzo de la red micelial)
```

## Pila tecnológica

- **Front-End:** React + TypeScript (Vite), TailwindCSS, Phaser.js.
- **Web3 connectivity:** viem + wagmi (MetaMask / inyectado).
- **Smart contracts:** Solidity 0.8.28 + Foundry, OpenZeppelin (Ownable, Pausable, ERC-20).

## Contratos ($REGEN)

```bash
cd contracts
forge build
forge test -vv          # 14 tests: distribución inicial, gasto, cap, pausa, autorización
```

### Despliegue local (Anvil)

```bash
# Terminal 1 — nodo local
anvil

# Terminal 2 — desplegar usando una llave de PRUEBA de Anvil (pública, local-only)
cp .env.example .env
source .env
forge script script/DeployRegenToken.s.sol --rpc-url "$RPC_URL" --broadcast
```

> ⚠️ Las llaves en `.env.example` son las llaves **públicas de prueba de Anvil**.
> Nunca uses ni subas llaves privadas reales (ver `.gitignore`).

## Frontend (Dashboard)

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

Copia `frontend/.env.example` a `frontend/.env` y ajusta
`VITE_REGEN_TOKEN_ADDRESS` con la dirección obtenida tras el despliegue.

El Dashboard muestra:
- Conexión de wallet (wagmi / inyectado).
- Saldos del usuario: $REGEN (on-chain) y Fiat (simulado).
- Lienzo de Phaser.js listo para renderizar la red micelial.

## Próximas fases

- Renderizado interactivo de la red micelial (grafo de capitales) en Phaser.
- Contabilidad por partida triple y verificación digital en tiempo real (D-MRV).
- Contratos de *matchmaking* y custodia de comunicación.

import type { Address } from 'viem'

/**
 * Address of the deployed $REGEN token. Set `VITE_REGEN_TOKEN_ADDRESS` in a
 * `.env` file after deploying with Foundry. Falls back to the deterministic
 * address produced by the bundled deploy script on a fresh Anvil node.
 */
export const REGEN_TOKEN_ADDRESS: Address =
  (import.meta.env.VITE_REGEN_TOKEN_ADDRESS as Address | undefined) ??
  '0x5FbDB2315678afecb367f032d93F642f64180aa3'

/** Minimal ABI of RegenToken used by the dashboard. */
export const REGEN_TOKEN_ABI = [
  {
    type: 'function',
    name: 'name',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'string' }],
  },
  {
    type: 'function',
    name: 'symbol',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'string' }],
  },
  {
    type: 'function',
    name: 'decimals',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint8' }],
  },
  {
    type: 'function',
    name: 'totalSupply',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'balanceOf',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'paused',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'bool' }],
  },
  {
    type: 'function',
    name: 'spendForCommunication',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'funder', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [],
  },
] as const

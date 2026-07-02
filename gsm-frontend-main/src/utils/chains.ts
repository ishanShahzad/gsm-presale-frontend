import { http } from 'viem';
import { base, baseSepolia, Chain, mainnet } from 'viem/chains';

export const supportedChains: readonly [Chain, ...Chain[]] = [
  base,
  mainnet,
  baseSepolia,
];
export const transports = {
  [base.id]: http(),
  [mainnet.id]: http(),
  [baseSepolia.id]: http(),
};
export const defaultChain = base;

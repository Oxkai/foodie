import { create } from 'zustand';

interface WalletInfo {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
}

interface WalletStore {
  walletProvider: any;
  walletInfo: WalletInfo;
  setWalletProvider: (provider: any) => void;
  setWalletInfo: (address: string | null, chainId: number | null, isConnected: boolean) => void;
}

export const useWalletStore = create<WalletStore>((set) => ({
  walletProvider: null,
  walletInfo: {
    address: null,
    chainId: null,
    isConnected: false,
  },
  setWalletProvider: (provider) => set({ walletProvider: provider }),
  setWalletInfo: (address, chainId, isConnected) =>
    set({
      walletInfo: { address, chainId, isConnected },
    }),
}));

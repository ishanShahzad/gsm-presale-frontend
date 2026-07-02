'use client';
import React, { PropsWithChildren, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { EthereumWalletConnectors } from '@dynamic-labs/ethereum';
import { createConfig, WagmiProvider } from 'wagmi';
import { DynamicWagmiConnector } from '@dynamic-labs/wagmi-connector';
import { supportedChains, transports } from '@/utils/chains';
import {
  DynamicContextProvider,
  getAuthToken,
  RemoveWallets,
} from '@dynamic-labs/sdk-react-core';
import { ChainProvider } from '@/context/ChainContextProvider';
import { HttpService } from '@/services/base.service';
import { userService } from '@/services/user.service';
import { AuthProvider } from '@/context/AuthContext';
import { AdminProvider } from '@/context/AdminContext';

// Web3-specific configuration - remove if using only web2
export const config = createConfig({
  multiInjectedProviderDiscovery: false,
  chains: supportedChains,
  ssr: true, // If your dApp uses server side rendering (SSR),
  transports,
});

const locale = {
  en: {
    dyn_login: {
      title: {
        all: 'Connect your wallet or sign up!',
      },
    },
  },
};
const AppProvider = ({ children }: PropsWithChildren) => {
  const [client] = useState(new QueryClient());

  return (
    <>
      <DynamicContextProvider
        settings={{
          environmentId: process.env.NEXT_PUBLIC_DYNAMIC_ID!,
          walletConnectors: [EthereumWalletConnectors],
          walletsFilter: RemoveWallets(['phantomevm']),
          events: {
            onAuthSuccess: async (args) => {
              console.log('onAuthSuccess was called', args);
              // you can get the jwt by calling the getAuthToken helper function
              const authToken = getAuthToken();
              HttpService.setToken(authToken!);

              const referralId = localStorage.getItem('referralId');
              if (!referralId) return;

              try {
                await userService.addReferral({ referralId });
                console.log('Referral added!');
              } catch (err) {
                console.log('Failed to add referral', err);
              }
            },
          },
        }}
        locale={locale}
      >
        <WagmiProvider config={config}>
          <QueryClientProvider client={client}>
            <DynamicWagmiConnector>
              <ChainProvider>
                <AdminProvider>
                  <AuthProvider>{children}</AuthProvider>
                </AdminProvider>
              </ChainProvider>
              <ReactQueryDevtools initialIsOpen={false} />
            </DynamicWagmiConnector>
          </QueryClientProvider>
        </WagmiProvider>
      </DynamicContextProvider>
    </>
  );
};

export default AppProvider;

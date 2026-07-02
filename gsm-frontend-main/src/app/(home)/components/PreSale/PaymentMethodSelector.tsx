import { Button } from '@/components/common';
import { ETHIcon, TetherIcon, USDCIcon } from '@/components/common/Icons';
import React, {
  Dispatch,
  ReactElement,
  SetStateAction,
  useEffect,
  useState,
} from 'react';
import { base, mainnet } from 'viem/chains';
import { useAccount, useBalance } from 'wagmi';

interface Iprops {
  setPaymentType: Dispatch<SetStateAction<string>>;
  onSelectPayment?: (option: PaymentOption) => void;
}

export interface PaymentOption {
  id: string;
  chainId: number;
  name: string;
  symbol: string;
  icon: ReactElement;
  value: number;
  network: string;
  disabled?: boolean;
  tokenAddress?: `0x${string}`; // optional for native tokens
  decimals?: number;
}

export const paymentOptions: PaymentOption[] = [
  {
    id: 'eth',
    chainId: mainnet.id,
    name: 'Ethereum',
    symbol: 'ETH',
    icon: <ETHIcon />,
    value: 99,
    network: 'Ethereum',
    tokenAddress: undefined, // Native ETH
  },
  {
    id: 'usdt',
    chainId: mainnet.id,
    name: 'Tether USD (Ethereum)',
    symbol: 'USDT',
    icon: <TetherIcon />,
    value: 99,
    network: 'Ethereum',
    tokenAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    decimals: 6,
  },
  {
    id: 'usdc',
    chainId: mainnet.id,
    name: 'USD Coin (Ethereum)',
    symbol: 'USDC',
    icon: <USDCIcon />,
    value: 99,
    network: 'Ethereum',
    tokenAddress: '0xA0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
    decimals: 6,
  },
  {
    id: 'eth_base',
    chainId: base.id,
    name: 'Ethereum (Base)',
    symbol: 'ETH',
    icon: <ETHIcon />,
    value: 99,
    network: 'Base',
    tokenAddress: undefined, // Native ETH on Base
  },
  {
    id: 'usdt_base',
    chainId: base.id,
    name: 'Tether USD (Base)',
    symbol: 'USDT',
    icon: <TetherIcon />,
    value: 99,
    network: 'Base',
    tokenAddress: '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2', // Replace with actual Base USDT address
    decimals: 6,
  },
  {
    id: 'usdc_base',
    chainId: base.id,
    name: 'USD Coin (Base)',
    symbol: 'USDC',
    icon: <USDCIcon />,
    value: 99,
    network: 'Base',
    tokenAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', // Replace with actual Base USDC address
    decimals: 6,
  },
  // {
  //   id: 'usdc_base_sepolia',
  //   chainId: baseSepolia.id,
  //   name: 'USD Coin (Base Sepolia)',
  //   symbol: 'USDC',
  //   icon: <USDCIcon />,
  //   value: 99,
  //   network: 'Base Sepolia',
  //   tokenAddress: '0xDf4196ABbDd532659BAe33a24EC6CB73e9537fF4', // Replace with actual Base USDC address
  //   decimals: 18,
  // },
];

const networks: { name: string; disabled?: boolean }[] = [
  { name: 'ALL' },
  { name: 'Ethereum', disabled: false },
  { name: 'Base', disabled: false }, // Example: BSC is disabled
  // { name: 'Base Sepolia', disabled: false }, // Example: BSC is disabled
];

const TokenBalance = ({
  address,
  option,
}: {
  address: `0x${string}` | undefined;
  option: PaymentOption;
}) => {
  const { data, isLoading, error } = useBalance({
    address,
    chainId: option.chainId,
    token: option.tokenAddress,
  });

  const [usdPrice, setUsdPrice] = useState<number | null>(null);

  useEffect(() => {
    if (!option.tokenAddress) return;

    const fetchTokenPrice = async () => {
      try {
        // Replace this with your own mapping/token info as needed
        const tokenAddressLower = option?.tokenAddress?.toLowerCase();
        const chain = option.network.toLowerCase(); // example chains

        if (!tokenAddressLower) {
          setUsdPrice(0);
          return;
        }

        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/token_price/${chain}?contract_addresses=${tokenAddressLower}&vs_currencies=usd`,
        );
        const json = await res.json();
        const price = json[tokenAddressLower]?.usd;
        setUsdPrice(price || 0);
      } catch (err) {
        console.error('Failed to fetch token price', err);
        setUsdPrice(0);
      }
    };

    fetchTokenPrice();
  }, [option.tokenAddress, option.chainId]);
  console.log(usdPrice, 'usd');

  if (!address) return null;
  if (isLoading) return <span className="">0</span>;
  if (error) return <span className="">0</span>;

  return (
    <span className="">
      {data &&
      parseFloat(data.formatted) > 0 &&
      !/^0\.0{6}$/.test(parseFloat(data.formatted).toFixed(6))
        ? parseFloat(data.formatted).toFixed(6)
        : '0'}
    </span>
  );
};
const PaymentMethodSelector = ({ onSelectPayment, setPaymentType }: Iprops) => {
  const [selectedNetwork, setSelectedNetwork] = useState<string>('ALL');
  const { address } = useAccount();
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(
    null,
  );

  const disabledNetworks = networks
    .filter((n) => n.disabled)
    .map((n) => n.name);

  const filteredOptions =
    selectedNetwork === 'ALL'
      ? paymentOptions.filter((opt) => !disabledNetworks.includes(opt.network))
      : paymentOptions.filter((opt) => opt.network === selectedNetwork);

  const handleSelect = (option: PaymentOption) => {
    if (option.disabled) return;
    setSelectedPaymentId(option.id);
    onSelectPayment?.(option);
  };

  return (
    <div className="w-full rounded-md text-white shadow-md">
      <h2 className="mb-5 text-center text-base font-medium">
        Please Select Payment Method
      </h2>

      <div className="hideScrollbar mb-4 flex flex-nowrap gap-3 overflow-auto">
        {networks.map(({ name, disabled }) => (
          <button
            key={name}
            onClick={() => !disabled && setSelectedNetwork(name)}
            disabled={disabled}
            className={`block w-[130px] flex-shrink-0 whitespace-nowrap rounded-md px-4 py-4 text-sm font-bold transition ${
              selectedNetwork === name ? 'bg-white text-black' : 'bg-gray-700'
            } ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
          >
            {name === 'ALL' ? 'All' : name}
          </button>
        ))}
      </div>

      <div className="hideScrollbar h-[240px] space-y-3 overflow-auto rounded-[14px] bg-[#212121] p-4">
        {filteredOptions.map((option) => {
          const isDisabled = option.disabled;

          return (
            <div
              key={option.id}
              onClick={() => handleSelect(option)}
              className={`flex items-center justify-between rounded-md px-2 py-2 text-sm transition ${
                selectedPaymentId === option.id
                  ? 'ring-orange-500 bg-[#333] ring-1'
                  : ''
              } ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-[#2d2d2d]'}`}
            >
              <div className="flex items-center gap-2">
                {option.icon}
                <p className="text-sm font-normal text-white">
                  {option.symbol}
                  <span className="block text-[10px] text-[#999999]">
                    {option.name}
                  </span>
                </p>
              </div>
              <span>
                <TokenBalance address={address} option={option} />
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-8 border-t border-gray-600 pt-2 text-center">
        <span className="relative -top-5 inline-block bg-[#171717] px-4 py-1 text-sm text-white">
          OR
        </span>
        <Button onClick={() => setPaymentType('Card')} className="mt-2 w-full">
          Buy With Card
        </Button>
      </div>
    </div>
  );
};

export default PaymentMethodSelector;

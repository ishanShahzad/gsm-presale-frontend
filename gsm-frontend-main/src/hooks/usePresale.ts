import { PresaleABI, PresaleABI__factory } from '@/lib/typechain';
import { useMemo } from 'react';
import { useAccount } from 'wagmi';
import { useEthersSigner } from './useEthersSigner';
import { useQuery } from '@tanstack/react-query';

const PRESALE_ADDRESS = process.env.NEXT_PUBLIC_PRESALE_ADDRESS as string;

export const usePresale = () => {
  const { address: userAddress, isConnected } = useAccount();
  const signer = useEthersSigner();

  const contract: PresaleABI | null = useMemo(() => {
    if (!signer || !PRESALE_ADDRESS) return null;
    return PresaleABI__factory.connect(PRESALE_ADDRESS, signer);
  }, [signer]);

  const userPurchasedAmountData = useQuery({
    queryKey: ['userPurchasedAmount', userAddress],
    enabled: !!contract && !!userAddress && isConnected,
    queryFn: async () => {
      if (!contract || !userAddress)
        throw new Error('Missing contract or wallet');
      const amount = await contract.getUserPurchasedAmount(userAddress);
      return amount;
    },
  });

  const purchase = async (fgfAmount: bigint, value: bigint) => {
    if (!contract) throw new Error('Contract not ready');
    return await contract.purchase(userAddress!, fgfAmount, {
      value,
    });
  };

  const recoverClaimRecords = async (
    records: { user: string; amount: bigint }[],
  ) => {
    if (!contract) throw new Error('Contract not ready');
    return await contract.recoverClaimRecords(records);
  };

  return {
    contract,
    userPurchasedAmountData,
    purchase,
    recoverClaimRecords,
  };
};

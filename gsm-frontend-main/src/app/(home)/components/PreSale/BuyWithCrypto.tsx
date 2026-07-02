import React, { Dispatch, SetStateAction, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { ChevronDown } from 'lucide-react';
import { Usdt } from '@/components/common/Icons';
import { Button } from '@/components/common';
import Modal from '@/components/common/Modal';
import PaymentMethodSelector, {
  PaymentOption,
  paymentOptions,
} from './PaymentMethodSelector';
import { Input } from '@/components/common/Forms/Input';
import { useAccount, useBalance, useChainId } from 'wagmi';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { toast } from 'react-toastify';
import { usePrice } from '@/hooks/usePrice';
import { parseBlockchainError } from '@/utils/errorParser';
import SuccessComponent from './SuccessComponent';
import { tokenValues } from '@/constants/token.constants';
import { useTransferToken } from '@/hooks/useTransferToken';
import { supportedChains } from '@/utils/chains';
import { Address } from 'viem';
import { formatDisplayAmount, hasSufficientBalance } from '@/lib/utils';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { transactionsService } from '@/services/transaction.service';

interface IProps {
  setPaymentType: Dispatch<SetStateAction<string>>;
}
const tokenPrice = tokenValues.price;

const schema = yup.object({
  payAmount: yup
    .number()
    .typeError('Amount must be a number')
    .required('Pay amount is required')
    .positive('Amount must be greater than zero')
    .min(
      tokenPrice,
      `Pay amount must be greater than or equal to ${tokenPrice}`,
    ),
  receiveAmount: yup
    .number()
    .typeError('Amount must be a number')
    .required('Receive amount is required')
    .positive('Amount must be greater than zero')
    .min(10, `Receive amount must be greater than or equal to ${10}`),
});

type BuyCryptoFormValues = yup.InferType<typeof schema>;

const BuyWithCrypto = ({ setPaymentType }: IProps) => {
  const { isConnected } = useAccount();
  const { setShowAuthFlow, user, primaryWallet } = useDynamicContext();
  const chainId = useChainId();
  const activeChain = supportedChains.find((chain) => chain.id == chainId);

  const [openModal, setOpenModal] = useState(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [selectedPayment, setSelectedPayment] = useState<PaymentOption | null>(
    paymentOptions[0],
  );
  const [payAmount, setPayAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('');
  const [hash, setHash] = useState('');
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const { data: balanceData } = useBalance({
    address: primaryWallet?.address as Address,
    chainId: selectedPayment?.chainId,
    token: selectedPayment?.tokenAddress,
  });

  const transactionMutation = useMutation({
    mutationFn: (data: any) => transactionsService.createTransaction(data),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['user_tokens'] });
      console.log('transactionMutation transection successfull');
    },
  });
  const userBalance = balanceData?.formatted || '0';
  const { transfer } = useTransferToken();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BuyCryptoFormValues>({
    resolver: yupResolver(schema),
  });

  // const { data: ethPriceData } = usePrice('ETH');
  // const ethPrice = ethPriceData?.quote?.USD?.price
  //   ? Number(ethPriceData?.quote?.USD?.price).toFixed(4)
  //   : 0;
  // const ethPerUsd = 1 / (Number(ethPrice) | 0);
  // console.log(ethPerUsd, 'ethPerUsd');

  // 🔼 Top-level inside component
  const ethPriceData = usePrice('ETH');
  const usdtPriceData = usePrice('USDT');
  const usdcPriceData = usePrice('USDC');

  // Price map
  const priceMap: Record<string, number> = {
    ETH: ethPriceData?.data?.quote?.USD?.price || 0,
    USDT: usdtPriceData?.data?.quote?.USD?.price || 0,
    USDC: usdcPriceData?.data?.quote?.USD?.price || 0,
  };

  const sendEmail = async (
    amountToPayInCurrency: number,
    currencySymbol: string,
    transactionId: string,
  ) => {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: user?.email,
        numberOfTokens: Number(receiveAmount),
        amountPaid: Number(amountToPayInCurrency).toFixed(4),
        currencySymbol,
        transactionId,
        explorerLink: `${activeChain?.blockExplorers?.default?.url}/tx/${transactionId}`,
      }),
    });

    const data = await res.json();
    console.log(data);
  };

  const handlePayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPayAmount(value);

    const numeric = parseFloat(value);
    if (!isNaN(numeric)) {
      const received = (numeric / tokenPrice).toFixed(4);
      setReceiveAmount(received);
      setValue('receiveAmount', parseFloat(received), { shouldValidate: true });
    } else {
      setReceiveAmount('');
    }

    setValue('payAmount', parseFloat(value), { shouldValidate: true });
  };

  const handleReceiveChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setReceiveAmount(value);

    const numeric = parseFloat(value);
    if (!isNaN(numeric)) {
      const pay = (numeric * tokenPrice).toFixed(5);
      setPayAmount(pay);
      setValue('payAmount', parseFloat(pay), { shouldValidate: true });
    } else {
      setPayAmount('');
    }

    setValue('receiveAmount', parseFloat(value), { shouldValidate: true });
  };

  const onSelectPayment = (option: PaymentOption) => {
    setSelectedPayment(option);
    setOpenModal(false); // Close modal after selection
  };

  const onSubmit = (data: BuyCryptoFormValues) => {
    console.log('✅ Form Submitted:', {
      ...data,
      paymentMethod: selectedPayment,
    });

    if (!isConnected) {
      setShowAuthFlow(true);
      return;
    }
    buyTokens(data);
  };

  const buyTokens = async (data: BuyCryptoFormValues) => {
    try {
      setLoading(true);
      console.log(selectedPayment, 'selectedPayment--');

      if (primaryWallet?.connector.supportsNetworkSwitching()) {
        await primaryWallet.switchNetwork(selectedPayment?.chainId as number);
        await new Promise((resolve) => setTimeout(resolve, 300));
      }

      const currencySymbol = selectedPayment?.symbol;
      const currencyPrice = priceMap[currencySymbol || 'ETH'] || 0;

      // ✅ Convert USD to selected currency (ETH, USDT, etc.)
      const amountToPayInCurrency = Number(
        data?.payAmount / currencyPrice,
      ).toFixed(9);

      if (
        !hasSufficientBalance(
          userBalance,
          Number(amountToPayInCurrency),
          currencySymbol!,
        )
      ) {
        setLoading(false);
        return;
      }

      // ✅ Convert to smallest unit (wei or token decimals)
      // const amountInSmallestUnit = selectedPayment?.tokenAddress
      //   ? amountToPayInCurrency
      //   : amountToPayInCurrency;

      // ✅ Calculate how many tokens the user will get
      // const tokensToReceive = data?.payAmount / 0.0005; // token price in USD

      const hash = await transfer({
        tokenAddress: selectedPayment?.tokenAddress,
        amount: amountToPayInCurrency.toString(),
        recipient: '0x43e7089825Fb1F66B0fc8595e386C7DE844A6fac',
        decimals: selectedPayment?.decimals,
      });

      const transectionData = {
        amount: data.payAmount,
        tokens: data.receiveAmount,
        email: user?.email,
        address: primaryWallet?.address,
        txHash: hash,
        quote: selectedPayment?.symbol,
        timestamp: Math.floor(Date.now() / 1000),
      };
      if (hash) {
        setHash(hash);
        sendEmail(Number(amountToPayInCurrency), currencySymbol!, hash);
        transactionMutation.mutate(transectionData);
      }
      setSuccessModal(true);
      setLoading(false);
    } catch (err: any) {
      console.error(err);
      toast.error(parseBlockchainError(err));
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 text-white">
        <div className="flex gap-3">
          <div className="flex-1 bg-[#272727] p-3">
            <p className="text-xs text-[#777777]">You Pay (USD)</p>
            <div className="flex items-center justify-between">
              <div className="text-bas flex items-center">
                <Input
                  placeholder="0.00"
                  name="payAmount"
                  value={payAmount}
                  onChange={handlePayChange}
                  register={register}
                />
              </div>
              {/* <USDCIcon /> */}
              <p className="text-white">$</p>
            </div>
            {errors.payAmount && (
              <p className="text-xs text-red-500">{errors.payAmount.message}</p>
            )}
          </div>

          <div className="flex-1 bg-[#272727] p-3">
            <p className="text-xs text-[#777777]">You Receive (GSM Coin)</p>
            <div className="flex items-center justify-between">
              <Input
                placeholder="0.00"
                name="receiveAmount"
                value={receiveAmount}
                onChange={handleReceiveChange}
                register={register}
              />
              <img src="/assets/images/home/coin.svg" alt="coin" />
            </div>
            {errors.receiveAmount && (
              <p className="text-xs text-red-500">
                {errors.receiveAmount.message}
              </p>
            )}
          </div>
        </div>

        <div
          className="mt-3 flex cursor-pointer items-center justify-between bg-[#272727] p-3"
          onClick={() => setOpenModal(true)}
        >
          <div>
            <p className="mb-1 text-xs text-[#777777]">Select Payment Method</p>
            <div className="flex items-center gap-2">
              {selectedPayment?.icon ?? <Usdt />}
              <span>{selectedPayment?.symbol ?? 'USDT'}</span>
              <span className="text-xs text-gray-400">
                {selectedPayment?.network && `(${selectedPayment.network})`}
              </span>
            </div>
          </div>
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </div>

        <p className="mt-2 text-xs text-white">
          ⓘ You will get <strong>{formatDisplayAmount(receiveAmount)}</strong>{' '}
          GSM Coins
        </p>

        <Button
          type="submit"
          className="mt-5 w-full"
          isLoading={loading}
          disabled={loading}
        >
          Buy Now
        </Button>

        <Button
          variant="outline"
          className="mt-3 w-full"
          onClick={() => setPaymentType('')}
        >
          Back
        </Button>

        <div className="mt-5 text-center text-xs font-normal text-white">
          {/* <p>
            Want to pay with Card instead?{' '}
            <span
              onClick={() => setPaymentType('Card')}
              className="cursor-pointer text-orange hover:underline"
            >
              Click Here
            </span>
          </p> */}
          {/* <p className="mt-4 text-orange">
            Not enough Crypto?{' '}
            <span
              className="cursor-pointer text-orange hover:underline"
              onClick={() => openFundingOptions()}
            >
              Top up now with your Card
            </span>
          </p> */}
        </div>
      </form>

      <Modal
        className="hideScrollbar !h-max !max-w-[530px]"
        show={openModal}
        hide={() => setOpenModal(false)}
      >
        <PaymentMethodSelector
          setPaymentType={setPaymentType}
          onSelectPayment={onSelectPayment}
        />
      </Modal>

      <Modal
        className="hideScrollbar !h-max !max-w-[530px]"
        show={successModal}
        hide={() => setSuccessModal(false)}
      >
        <SuccessComponent amount={receiveAmount} hash={hash!} />
      </Modal>
    </>
  );
};

export default BuyWithCrypto;

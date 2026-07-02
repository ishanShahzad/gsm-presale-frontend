import React, { Dispatch, SetStateAction, useState } from 'react';
import { Button } from '@/components/common';
import { Input } from '@/components/common/Forms/Input';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { usePrice } from '@/hooks/usePrice';
import { Interface } from 'ethers';
import { signSmartContractData } from '@wert-io/widget-sc-signer';
import { useActiveChain } from '@/context/ChainContextProvider';
import WertWidget from '@wert-io/widget-initializer';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';
import Modal from '@/components/common/Modal';
import WertInitializing from './WertInitializing';
import { tokenValues } from '@/constants/token.constants';
import SuccessComponent from './SuccessComponent';

const tokenPrice = tokenValues.price;

// Define schema for validation using Yup
const schema = yup.object({
  payAmount: yup
    .number()
    .typeError('Amount must be a number')
    .required('Pay amount is required')
    .positive('Amount must be greater than zero')
    .min(tokenPrice),
  receiveAmount: yup
    .number()
    .typeError('Amount must be a number')
    .required('Receive amount is required')
    .positive('Amount must be greater than zero')
    .min(1),
});

type BuyCryptoFormValues = yup.InferType<typeof schema>;

interface IProps {
  setPaymentType: Dispatch<SetStateAction<string>>;
}

const BuyWithCard = ({ setPaymentType }: IProps) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [hash, setHash] = useState('');
  const [wertInitializingModal, setWertInitializingModal] =
    useState<boolean>(false);
  const { user, setShowAuthFlow, primaryWallet } = useDynamicContext();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BuyCryptoFormValues>({
    resolver: yupResolver(schema),
  });

  const [payAmount, setPayAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('');

  const { activeChain } = useActiveChain();

  const { data: ethPriceData } = usePrice('ETH');
  const ethPrice = ethPriceData?.quote?.USD?.price
    ? Number(ethPriceData?.quote?.USD?.price).toFixed(4)
    : 0;
  const ethPerUsd = 1 / (Number(ethPrice) | 0);

  const handlePayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPayAmount(value);

    const numeric = parseFloat(value);
    if (!isNaN(numeric)) {
      const received = (numeric / tokenPrice).toFixed(3);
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
      const pay = (numeric * tokenPrice).toFixed(3);
      setPayAmount(pay);
      setValue('payAmount', parseFloat(pay), { shouldValidate: true });
    } else {
      setPayAmount('');
    }

    setValue('receiveAmount', parseFloat(value), { shouldValidate: true });
  };

  const sendEmail = async (amount: number, transactionId: string) => {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: user?.email,
        numberOfTokens: Number(amount) / tokenPrice,
        amountPaid: Number(amount),
        transactionId,
      }),
    });

    const data = await res.json();
    console.log(data);
  };

  const encodeFunctionData = (
    functionName: string,
    typesArray: any[],
    valuesArray: any[],
  ) => {
    const iface = new Interface([`function ${functionName}`]);
    return iface.encodeFunctionData(functionName, valuesArray);
  };

  const buyWithCard = (data: BuyCryptoFormValues) => {
    if (!user) {
      setShowAuthFlow(true);
      return;
    }
    setLoading(true);
    setWertInitializingModal(true);
    setTimeout(() => {
      setWertInitializingModal(false);
    }, 3000);

    const tokens = Number(Number(data.payAmount) / tokenPrice).toFixed();
    const ethValue = Number((Number(data.payAmount) * ethPerUsd).toFixed(8));

    const functionName = 'purchase(address,uint256)';
    const types = ['address', 'uint256'];
    const values = [primaryWallet?.address, tokens];

    const encodedData = encodeFunctionData(functionName, types, values);

    const signedData = signSmartContractData(
      {
        address: primaryWallet?.address as string,
        commodity: 'ETH',
        network: activeChain.name.toLowerCase(),
        commodity_amount: ethValue,
        sc_address: process.env.NEXT_PUBLIC_PRESALE_ADDRESS as string,
        sc_input_data: encodedData, // Assuming you need the actual encoded function call here
      },
      process.env.NEXT_PUBLIC_PRIVATE_KEY as string,
    );

    const wertWidget = new WertWidget({
      email: user?.email,
      // ...(user.firstName && {
      //   full_name: `${user.firstName} ${user.lastName}`,
      // }),
      ...signedData,

      partner_id: process.env.NEXT_PUBLIC_PARTNER_ID as string,
      click_id: `${user?.email}+${uuidv4()}`, // Unique id of purchase in your system
      origin: process.env.NEXT_PUBLIC_WERT_URL,
      listeners: {
        loaded: () => {
          setWertInitializingModal(false);
        },
        'payment-status': (paymentData) => {
          if (paymentData.status === 'success') {
            sendEmail(data?.payAmount, paymentData?.tx_id as string);
            //success modal
            setHash(paymentData?.tx_id ?? '');
            setSuccessModal(true);
          } else if (paymentData.status === 'failed') {
            toast.error('Payment failed');
            console.error('Payment failed:', paymentData);
          }
          setLoading(false);
        },
        close: () => {
          setLoading(false);
        },
      },
    });

    wertWidget.open();
  };

  const onSubmit = (data: BuyCryptoFormValues) => {
    console.log('✅ Form Submitted:', {
      ...data,
    });
    buyWithCard(data);
  };

  return (
    <div className="mt-5 text-white">
      {/* Pay and Receive Section */}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
              <p className="text-white">$</p>
            </div>
            {errors.payAmount && (
              <p className="text-xs text-red-500">{errors.payAmount.message}</p>
            )}
          </div>

          <div className="flex-1 bg-[#272727] p-3">
            <p className="text-xs text-[#777777]">You Receive (Coin Name)</p>
            <div className="flex items-center justify-between">
              <Input
                placeholder="0.00"
                name="receiveAmount"
                value={receiveAmount}
                onChange={handleReceiveChange}
                register={register}
              />
              <img src="/assets/images/home/coin.svg" alt="" />
            </div>
            {errors.receiveAmount && (
              <p className="text-xs text-red-500">
                {errors.receiveAmount.message}
              </p>
            )}
          </div>
        </div>

        <p className="mt-2 text-xs text-white">
          ⓘ You will get {receiveAmount} GSM Coin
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
          onClick={() => {
            setPaymentType('');
          }}
        >
          Back
        </Button>
      </form>

      <div className="mt-5 text-center text-xs font-normal text-white">
        <p className="text-xs font-normal text-white">
          Want to pay with Crypto instead?{' '}
          <span
            onClick={() => {
              setPaymentType('Crypto');
            }}
            className="cursor-pointer text-orange hover:underline"
          >
            Click Here
          </span>
        </p>
      </div>

      <Modal
        className="hideScrollbar !h-max !max-w-[600px]"
        show={wertInitializingModal}
        hide={() => setWertInitializingModal(false)}
      >
        <WertInitializing />
      </Modal>
      <Modal
        className="hideScrollbar !h-max !max-w-[600px]"
        show={successModal}
        hide={() => setSuccessModal(false)}
      >
        <SuccessComponent amount={payAmount} hash={hash} />
      </Modal>
    </div>
  );
};

export default BuyWithCard;

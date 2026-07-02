'use client';
import { Button, Container } from '@/components/common';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import ProgressBar from './ProgressBar';
import BuyWithCrypto from './BuyWithCrypto';
import BuyWithCard from './BuyWithCard';
import { useQuery } from '@tanstack/react-query';
import { transactionsService } from '@/services/transaction.service';
import { tokenValues } from '@/constants/token.constants';
import Modal from '@/components/common/Modal';
import AOS from 'aos';
import {
  useDynamicContext,
  useOpenFundingOptions,
} from '@dynamic-labs/sdk-react-core';
import { useBalance } from 'wagmi';
import { Address } from 'viem';
import { formatDisplayAmount } from '@/lib/utils';
const CountdownComponent = dynamic(
  () => import('@/components/common/CountdownComponent'),
  {
    ssr: false,
  },
);
const PreSale = () => {
  const [paymentType, setPaymentType] = useState('');
  const [prevBalance, setPrevBalance] = useState(0);
  const [showOthers, setShowOthers] = useState(false);

  const { openFundingOptions } = useOpenFundingOptions();
  const { user, setShowAuthFlow, primaryWallet } = useDynamicContext();

  const { data: balance } = useBalance({
    address: primaryWallet?.address as Address,
  });

  // Countdown to 15 July 2026
  const targetDate = new Date('2026-07-15T00:00:00Z');

  // const { userPurchasedAmountData } = usePresale();
  // const { data: salesData } = useQuery({
  //   queryKey: ['sales'],
  //   queryFn: () => transactionsService.getTotalTokenSales(),
  // });

  const { data: userTokens } = useQuery({
    queryKey: ['user_tokens', primaryWallet?.address, user?.email], // include both
    queryFn: () =>
      transactionsService.getUserTotalTokens({
        address: primaryWallet?.address,
        email: user?.email,
      }),
    enabled: !!primaryWallet?.address || !!user?.email,
  });

  const userPurchasedAmountData = userTokens?.data?.data || 0;
  // const soldTokens = salesData?.data?.data || 0;
  const totalAmount = tokenValues.totalAmount;
  // const percentage = Number(Number((soldTokens / totalAmount) * 100).toFixed());

  const handleBuy = () => {
    if (!user) {
      setShowAuthFlow(true);
      return;
    }

    // 0.001 ETH in wei
    // const minimumRequired = BigInt(1e15); // 0.001 ETH = 1e15 wei

    // Add an estimated gas fee buffer (~0.0005 ETH = 5e14 wei)
    // const estimatedGasFee = BigInt(5e14); // Adjust this based on network

    // const totalRequired = minimumRequired + estimatedGasFee;

    // if (balance && balance.value < totalRequired) {
    //   setPrevBalance(Number(balance.value)); // set previous balance to compare later
    //   openFundingOptions(); // opens the funding popup
    //   return;
    // }

    setPaymentType('Crypto');
  };
  const handleCardOption = () => {
    if (!user) {
      setShowAuthFlow(true);
      return;
    }

    setPaymentType('Card');
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);

  useEffect(() => {
    if (prevBalance !== null && balance?.value && balance.value > prevBalance) {
      // setPaymentType('Crypto');
      setPrevBalance(0); // reset
    }
  }, [balance?.value, prevBalance]);

  return (
    <div>
      <Container className="relative border-l border-r border-borderColor py-14">
        <div className="mx-auto max-w-[600px]">
          <div className="absolute -right-1.5 -top-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
          <div className="absolute -left-1.5 -top-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
          <h2 className="h2 text-center" data-aos="fade-up">
            Official GSM Launch Countdown
          </h2>
          <CountdownComponent date={targetDate} />
          <div className="mb-4 mt-7 rounded-md bg-white/10 px-2 py-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#E8E8E8]">
                Current Stage: Final Bonus Presale
              </span>
              <span className="text-xs text-white">
                Price - ${tokenValues?.price}
              </span>
            </div>
            <div className="my-2 h-[1px] w-full bg-white/20"></div>
            <div className="flex items-center justify-between">
              <span className="whitespace-nowrap text-xs text-[#E8E8E8]">
                Next Phase: Token Launch & Liquidity Activation
              </span>
            </div>
          </div>
          <ProgressBar percentage={80} />
          <span className="mt-2 block w-full text-right text-xs text-white">
            Total Supply: {totalAmount.toLocaleString()}
          </span>

          {userPurchasedAmountData ? (
            <div className="mt-4 flex items-center justify-between">
              <span className="text-base text-white/60">Purchased Amount</span>
              <div className="flex items-center gap-1 text-base text-orange">
                <img src="/assets/images/home/coin.svg" alt="coin" />
                {formatDisplayAmount(userPurchasedAmountData?.totalTokens) || 0}
              </div>
            </div>
          ) : null}

          {paymentType == '' ? (
            <div className="">
              <div className="mt-5 grid grid-cols-2 items-center gap-2.5">
                <Button
                  className="h-[51px] w-full font-medium"
                  onClick={() => handleBuy()}
                >
                  Buy with Crypto
                </Button>
                <Button
                  className="h-[51px] w-full font-medium"
                  onClick={() => {
                    // setPaymentType('Card');
                    handleCardOption();
                  }}
                >
                  Buy With Card
                </Button>
              </div>
              {/* <div className="flex justify-center">
              {' '}
              <Link
                href="#"
                className="mt-5 text-center text-xs text-orange underline"
              >
                Don’t have a wallet?
              </Link>
            </div> */}
            </div>
          ) : paymentType == 'Crypto' ? (
            <BuyWithCrypto setPaymentType={setPaymentType} />
          ) : paymentType == 'Card' ? (
            <BuyWithCard setPaymentType={setPaymentType} />
          ) : null}

          <div className="mt-5 text-center text-xs font-normal text-white">
            <p className="mt-4 text-orange">
              Don&apos;t have enough Crypto?{' '}
              <span
                className="cursor-pointer text-orange hover:underline"
                onClick={() => {
                  if (!primaryWallet?.isConnected) {
                    setShowAuthFlow(true);
                  }
                  openFundingOptions();
                }}
              >
                Top up with Debit/Credit Card
              </span>
            </p>
          </div>

          <div className="mt-5 flex items-center justify-center gap-1">
            <span className="text-xs text-primary">Powered by</span>
            <img src="/assets/images/home/logo.svg" alt="" />
          </div>
        </div>
        <Modal
          className="hideScrollbar !h-max !max-w-[800px] !pb-6 md:pb-0"
          show={showOthers}
          hide={setShowOthers}
        >
          <div className="relative">
            <iframe
              width={660}
              className="h-[630px] w-full"
              title="Embedded URL"
              src="https://form.typeform.com/to/RmfcBQ0b"
            ></iframe>
          </div>
        </Modal>
      </Container>
    </div>
  );
};

export default PreSale;

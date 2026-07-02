import { formatDisplayAmount } from '@/lib/utils';
import { supportedChains } from '@/utils/chains';
import React from 'react';
import { LiaCheckCircleSolid } from 'react-icons/lia';
import { useChainId } from 'wagmi';

// import {useTranslations } from 'next-intl';
type Props = {
  amount: string;
  hash: string;
};

const SuccessComponent = ({ amount, hash }: Props) => {
  //  const t = useTranslations();
  const chainId = useChainId();
  const activeChain = supportedChains.find((chain) => chain.id == chainId);

  return (
    <>
      <div className="relative flex flex-col items-center pb-5">
        <LiaCheckCircleSolid className="h-20 w-20 text-orange" />
        <h2 className="mt-5 text-center text-3xl text-primary sm:text-4xl">
          Purchase{' '}
          <span className="relative text-primary">
            {' '}
            Successful
            {/* <img
              src="/assets/images/home/headingimg.svg"
              alt=""
              className="absolute left-0"
            /> */}
          </span>
        </h2>
        <p className="mt-7 text-center text-base text-white sm:text-lg lg:w-[70%]">
          You have successfully bought {formatDisplayAmount(amount)} GSM Coins.
          Thank you for your purchase
        </p>
        <a
          rel="noreferrer"
          target="_blank"
          href={`${activeChain?.blockExplorers?.default?.url}/tx/${hash}`}
          className="mt-4 cursor-pointer text-center text-base text-orange hover:underline sm:text-lg"
        >
          View Transaction
        </a>
      </div>
    </>
  );
};

export default SuccessComponent;

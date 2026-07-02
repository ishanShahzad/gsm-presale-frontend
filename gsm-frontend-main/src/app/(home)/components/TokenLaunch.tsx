'use client';
import { Container } from '@/components/common';
import Goals from '@/components/common/Icons/Goals';
import Presale from '@/components/common/Icons/Presale';
import Tick from '@/components/common/Icons/Tick';
import Token from '@/components/common/Icons/Token';
import React, { useEffect } from 'react';
import AOS from 'aos';

const data = [
  {
    icon: <Goals />,
    title: 'Key Goals:',
    items: [
      'Token Presale & TGE',
      'Smart Contract Development',
      'Tokenomics, Whitepaper, and Pitch Deck',
      'Community Building',
      'Strategic Partnerships (Launchpads & Exchanges)',
      'Brands and Influencers',
    ],
  },
  {
    icon: <Token />,
    title: 'Token Utilities:',
    items: [
      'Cashback Rewards',
      'Platform Access',
      'Staking & Loyalty',
      'Brand Partnerships',
      'Affiliate Commerce Integration',
      'Influencer Marketing',
      'Reduce Customer Acquisition',
    ],
  },
  {
    icon: <Presale />,
    title: 'Presale Strategy:',
    items: [
      'Whitelisting + KYC Enabled',
      'Anti-Whale & Anti-Bot Protections',
      'Smart Contract Audited by Certik',
      'Exchange Listings (DEX + CEX)',
      'Live Token Price Widget',
    ],
  },
];

const TokenLaunch = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);
  return (
    <>
      <div className="py-5">
        <Container>
          <div
            className="mx-auto flex w-full max-w-[720px] flex-col items-center"
            data-aos="fade-up"
          >
            <img src="/assets/images/phase1.svg" alt="" />
            <h2 className="h2 mt-4 !text-[#868686]">GSM Token Launch</h2>
            <p className="mt-4 text-center">
              We&apos;re launching the GSM Utility Token to fund development,
              fuel the reward economy, and build a next-generation social
              commerce ecosystem.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 text-white md:grid-cols-2 md:px-[74px] lg:grid-cols-3">
            {data.map((item, index) => {
              return (
                <div
                  className="relative flex flex-col border border-[#1C1C1C] px-7 py-8"
                  key={index}
                  data-aos="fade-up"
                >
                  <img
                    src="/assets/images/starimg.svg"
                    className="absolute left-0 top-0"
                    alt=""
                  />
                  <div className="absolute -bottom-1.5 -right-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
                  {item.icon}
                  <h3 className="mt-3 text-left text-sm font-medium">
                    {item.title}
                  </h3>
                  <ul className="mt-4 space-y-2 text-left text-sm font-normal text-white">
                    {item.items.map((liItem, liIndex) => (
                      <li
                        key={liIndex}
                        className="flex items-center gap-1 text-[#A6A6A6]"
                      >
                        <Tick /> {liItem}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </>
  );
};
export default TokenLaunch;

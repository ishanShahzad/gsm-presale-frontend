'use client ';
import { Container } from '@/components/common';
import ImageComponent from '@/components/common/ImageComponent';
import React, { forwardRef, useEffect } from 'react';
// eslint-disable-next-line import/no-unresolved
import { motion } from 'framer-motion';
import AOS from 'aos';

const Tokenomics = forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>(
  (props, ref) => {
    useEffect(() => {
      AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
      });
    }, []);
    const tokenData = [
      {
        label: 'Private Sale',
        tokens: '2,400,000,000',
        color: '#A2F257',
      },
      {
        label: 'Rewards',
        tokens: '2,000,000,000',
        color: '#00FF44',
      },
      {
        label: 'Marketing',
        tokens: '2,000,000,000',
        color: '#3775B8',
      },
      {
        label: 'Liquidity',
        tokens: '1,200,000,000',
        color: '#FFCB7F',
      },
      {
        label: 'CEX',
        tokens: '1,000,000,000',
        color: '#FFB200',
      },

      {
        label: 'Pre - Sale',
        tokens: '6,000,000,000',
        color: '#40C2B8',
      },
      {
        label: 'Team',
        tokens: '2,400,000,000',
        color: '#FF591C',
      },

      {
        label: 'Staking',
        tokens: '1,000,000,000',
        color: '#900A83',
      },
      {
        label: 'Project Funds',
        tokens: '2,000,000,000',
        color: '#0084FF',
      },
    ];
    return (
      <Container>
        <div
          className="py-[50px] sm:py-[100px]"
          id="tokenomics"
          ref={ref}
          {...props}
        >
          <div className="flex items-center justify-center">
            <img src="/assets/images/home/tokenlabel.svg" alt="" />
          </div>
          <h2 className="h2 mt-5 text-center" data-aos="fade-up">
            Token <span className="text-[#868686]"> Distribution</span>
          </h2>
          <p
            className="m-auto mt-4 w-full text-center sm:max-w-[720px]"
            data-aos="fade-up"
          >
            The GSM tokenomics framework is designed for sustainable growth and
            long-term value. With a total supply of 20 billion coins, the
            allocation supports balanced distribution, ecosystem development,
            and liquidity. Significant portions are reserved for community
            rewards, staking, and strategic reserves for partnerships. The
            framework also includes coin burns and buybacks to enhance value for
            holders.
          </p>
          <div className="ani relative m-auto mt-[50px] flex h-[343px] w-[343px] rounded-full sm:h-[538px] sm:w-[532px] xs1:w-[300px]">
            <motion.div
              initial={{ rotate: 0 }}
              whileInView={{ rotate: 360 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              viewport={{ amount: 0.3 }}
              className="h-full w-full"
            >
              <ImageComponent
                src={'/assets/images/home/chart.svg'}
                figClassName="h-full w-full"
                fill
                className=""
              />
            </motion.div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <h2 className="text-xs font-bold text-white sm:text-sm">
                Total Supply
              </h2>
              <p className="mt-4 text-sm font-medium text-white sm:text-lg">
                20,000,000,000
              </p>
            </div>
          </div>

          <div className="gap- m-auto mt-8 flex flex-col flex-wrap items-center justify-center gap-3 sm:mt-12 sm:max-w-[960px] sm:flex-row">
            {tokenData.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-5 text-xs text-white"
              >
                <div
                  className="flex h-[10px] w-[10px] items-center justify-center rounded-full border"
                  style={{ borderColor: item.color }}
                >
                  <div
                    className="h-[5px] w-[5px] rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                </div>

                <span>
                  {item.label} ({item.tokens} coins)
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    );
  },
);
Tokenomics.displayName = 'Tokenomics';

export default Tokenomics;

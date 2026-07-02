'use client';
import React, { forwardRef, useEffect } from 'react';
// eslint-disable-next-line import/no-unresolved
import { motion } from 'framer-motion';
import Container from '@/components/common/Container';
import AOS from 'aos';

const roadmapItems = [
  {
    quarter: 'Q2 2026 — Ecosystem Expansion',
    status: 'active',
    items: [
      'GSM presale enters final stages',
      'Mobile apps approved by Google/Apple',
      'Continued backend and dashboard development',
      'Expansion to 350+ affiliate brand offers',
      'Whitepaper, tokenomics, and investor materials finalized',
      'Begin Marketing Campaign',
      'Community growth and Telegram mining ecosystem expansion',
    ],
  },
  {
    quarter: 'Q3 2026 — Platform Activation',
    status: 'active',
    items: [
      'Major Android and iOS app updates released',
      'Cashback reward system goes live',
      'Users begin earning rewards for purchases and engagement',
      'Influencer campaign system activated',
      'Expanded affiliate integrations including Rakuten, CJ Affiliate, AWIN, Amazon, and Impact partnerships',
      'User dashboard optimization and onboarding improvements',
      'Official GSM token launch preparation and liquidity planning',
    ],
  },
  {
    quarter: 'Q4 2026 — Commerce & Reward Expansion',
    status: 'future',
    items: [
      'Increased brand onboarding and campaign activity',
      'Enhanced posting and engagement reward systems',
      'Expanded cashback campaigns and promotions',
      'Exploration of stable reward options such as USDT alongside GSM',
      'Marketplace and coupon reward integrations',
      'Growth-focused marketing and user acquisition expansion',
    ],
  },
  {
    quarter: '2027 — Global Ecosystem Growth',
    status: 'future',
    items: [
      'Integrate in-store reward options',
      'International expansion opportunities',
      'Expanded commerce and affiliate partnerships',
      'Advanced influencer and participation campaigns',
      'Additional ecosystem utility and reward integrations',
      'Continued scaling of the GSM reward economy',
    ],
  },
];

const RoadMap = forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>(
  (props, ref) => {
    useEffect(() => {
      AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
      });
    }, []);
    return (
      <div className="py-5" id="roadmap" ref={ref} {...props}>
        <Container>
          <div className="mx-auto flex w-full max-w-[720px] flex-col items-center">
            <img src="/assets/images/roadmap.svg" alt="" />
            <h2 className="h2 mt-4 !text-[#868686]" data-aos="fade-up">
              The Road Ahead
            </h2>
            <p className="mt-4 text-center" data-aos="fade-up">
              Building the Future of Reward-Based Commerce
            </p>
          </div>

          {/* Desktop: flow rows + spine at 50% so long copy does not break absolute layout; lines use inline colors (Tailwind cannot do bg-[${var}]). */}
          <div className="relative mx-auto mt-16 hidden max-w-6xl px-4 lg:block xl:max-w-7xl">
            <div
              className="pointer-events-none absolute bottom-0 left-1/2 top-0 w-[1.5px] -translate-x-1/2 bg-[#7F8685]"
              aria-hidden
            />
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '52%' }}
              transition={{ duration: 1.35, ease: 'easeInOut' }}
              viewport={{ amount: 0.12, once: true }}
              className="pointer-events-none absolute left-1/2 top-0 w-[1.5px] -translate-x-1/2 bg-[#D1A545]"
              aria-hidden
            />

            {roadmapItems.map((item, index) => {
              const isEven = index % 2 === 0;
              const isActive = item.status === 'active';
              const lineColor = isActive ? '#D1A545' : '#7F8685';

              const content = (
                <div
                  className={`w-full max-w-xl ${
                    isEven ? 'ml-auto text-left' : 'mr-auto text-left'
                  }`}
                >
                  <h3
                    className={`mb-5 text-lg font-bold ${
                      isActive ? 'text-[#D1A545]' : 'text-[#7F8685]'
                    }`}
                  >
                    {item.quarter}
                  </h3>
                  <div className="space-y-[15px]">
                    {item.items.map((task, taskIndex) => (
                      <div
                        key={taskIndex}
                        className="flex w-full items-start justify-start gap-2.5"
                      >
                        <div className="relative mt-0.5 h-5 w-5 shrink-0">
                          <img
                            className="absolute left-0.5 top-1 h-[13px] w-4"
                            alt=""
                            src="/assets/images/tick.svg"
                          />
                        </div>
                        <span className="text-left text-base leading-snug text-white">
                          {task}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );

              const node = isActive ? (
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  viewport={{ once: true }}
                  className="relative z-20 h-12 w-12 shrink-0 rounded-full bg-[#FFC279] shadow-[0_0_20px_rgba(209,165,69,0.45)]"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ amount: 0.2, once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.25,
                      ease: 'easeInOut',
                    }}
                    className="absolute left-[13px] top-[13px] h-[22px] w-[22px] rounded-[11px] bg-[#D1A545]"
                  />
                </motion.div>
              ) : (
                <div className="relative z-20 h-12 w-12 shrink-0 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.12)]">
                  <div className="absolute left-[13px] top-[13px] h-[22px] w-[22px] rounded-[11px] bg-[#7F8685]" />
                </div>
              );

              const hConnectorShell = `pointer-events-none absolute left-1/2 bottom-0 z-[3] h-px w-[50%] ${
                isEven ? '-translate-x-full' : ''
              }`;

              const horizontalConnector = isActive ? (
                <div className={hConnectorShell}>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    viewport={{ amount: 0.15, once: true }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1.15, ease: 'easeInOut' }}
                    style={{
                      backgroundColor: lineColor,
                      transformOrigin: isEven ? 'right center' : 'left center',
                    }}
                    className="h-full w-full"
                  />
                </div>
              ) : (
                <div
                  style={{ backgroundColor: lineColor }}
                  className={hConnectorShell}
                />
              );

              return (
                <div
                  key={index}
                  className="relative flex w-full items-start gap-6 py-12 md:gap-10 md:py-16 lg:gap-12 lg:py-5"
                >
                  {horizontalConnector}
                  {isEven ? (
                    <>
                      <div className="relative z-10 min-w-0 flex-1 pr-2 md:pr-6 lg:pr-10">
                        {content}
                      </div>
                      <div className="w-14 shrink-0 md:w-16" aria-hidden />
                      <div
                        className="hidden min-w-0 flex-1 lg:block"
                        aria-hidden
                      />
                    </>
                  ) : (
                    <>
                      <div
                        className="hidden min-w-0 flex-1 lg:block"
                        aria-hidden
                      />
                      <div className="w-14 shrink-0 md:w-16" aria-hidden />
                      <div className="relative z-10 min-w-0 flex-1 pl-2 md:pl-6 lg:pl-10">
                        {content}
                      </div>
                    </>
                  )}
                  {/* Junction: node sits on vertical spine where horizontal branch meets (not vertically centered in row). */}
                  <div className="pointer-events-none absolute left-1/2 top-full z-20 flex -translate-x-1/2 -translate-y-1/2 justify-center">
                    <div className="pointer-events-auto">{node}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile & tablet: left spine + nodes, all milestones stacked on the right (no static image). */}
          <div className="relative mx-auto mt-10 max-w-2xl px-4 pb-10 pt-2 lg:hidden">
            <div
              className="pointer-events-none absolute bottom-3 left-7 top-3 w-[1.5px] -translate-x-1/2 bg-[#7F8685]"
              aria-hidden
            />
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '48%' }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              viewport={{ amount: 0.08, once: true }}
              className="pointer-events-none absolute left-7 top-3 w-[1.5px] -translate-x-1/2 bg-[#D1A545]"
              aria-hidden
            />

            {roadmapItems.map((item, index) => {
              const isActive = item.status === 'active';
              // const lineColor = isActive ? '#D1A545' : '#7F8685';

              const mobileNode = isActive ? (
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.75, ease: 'easeInOut' }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="relative z-20 h-12 w-12 shrink-0 rounded-full bg-[#FFC279] shadow-[0_0_18px_rgba(209,165,69,0.45)]"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.2,
                      ease: 'easeInOut',
                    }}
                    className="absolute left-[13px] top-[13px] h-[22px] w-[22px] rounded-[11px] bg-[#D1A545]"
                  />
                </motion.div>
              ) : (
                <div className="relative z-20 h-12 w-12 shrink-0 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.1)]">
                  <div className="absolute left-[13px] top-[13px] h-[22px] w-[22px] rounded-[11px] bg-[#7F8685]" />
                </div>
              );

              // const branch = isActive ? (
              //   <motion.div
              //     initial={{ scaleX: 0 }}
              //     whileInView={{ scaleX: 1 }}
              //     viewport={{ once: true, amount: 0.12 }}
              //     transition={{ duration: 0.9, ease: 'easeInOut' }}
              //     style={{
              //       backgroundColor: lineColor,
              //       transformOrigin: 'left center',
              //     }}
              //     className="pointer-events-none absolute left-[calc(1.75rem+0.75px)] top-[1.625rem] z-[1] h-px w-10"
              //   />
              // ) : (
              //   <div
              //     style={{ backgroundColor: lineColor }}
              //     className="pointer-events-none absolute left-[calc(1.75rem+0.75px)] top-[1.625rem] z-[1] h-px w-10"
              //     aria-hidden
              //   />
              // );

              return (
                <div
                  key={`m-${index}`}
                  className="relative flex gap-2 pb-12 last:pb-3 sm:gap-3"
                >
                  {/* {branch} */}
                  <div className="relative z-10 -ml-5 flex w-14 shrink-0 justify-center pt-0.5">
                    {mobileNode}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`mb-4 text-left text-base font-bold sm:text-lg ${
                        isActive ? 'text-[#D1A545]' : 'text-[#7F8685]'
                      }`}
                    >
                      {item.quarter}
                    </h3>
                    <div className="space-y-3">
                      {item.items.map((task, taskIndex) => (
                        <div
                          key={taskIndex}
                          className="flex w-full items-start justify-start gap-2.5"
                        >
                          <div className="relative mt-0.5 h-5 w-5 shrink-0">
                            <img
                              className="absolute left-0.5 top-1 h-[13px] w-4"
                              alt=""
                              src="/assets/images/tick.svg"
                            />
                          </div>
                          <span className="text-left text-sm leading-snug text-white sm:text-base">
                            {task}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    );
  },
);
RoadMap.displayName = 'RoadMap';

export default RoadMap;

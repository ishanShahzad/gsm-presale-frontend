'use client';
import { Button, Container } from '@/components/common';
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import Modal from '@/components/common/Modal';
import ComingSoon from '@/components/ui/ComingSoon';

const TokenPowers = () => {
  const [showOthers, setShowOthers] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <div className="border-b border-[#1C1C1C]">
      <Container className="relative mt-12 border border-b-0 border-[#1C1C1C] pb-10 pt-12 lg:px-6">
        <div className="absolute -bottom-1.5 -right-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
        <div className="absolute -bottom-1.5 -left-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
        <div
          className="mx-auto flex w-full max-w-[750px] flex-col items-center"
          data-aos="fade-up"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-orange">
            Token Utility
          </p>
          <h2 className="h2 mt-4 text-center">
            The GSM Token Powers the Ecosystem
          </h2>
          <p className="mt-4 max-w-[700px] text-center text-sm text-white/80">
            The GSM token is designed to support:
          </p>
        </div>
        <div
          className="mx-auto mt-12 grid max-w-[900px] gap-6 lg:grid-cols-2"
          data-aos="fade-up"
        >
          <div className="rounded border border-[#1C1C1C] bg-[#0B0B0B] p-8">
            <h3 className="text-sm font-semibold text-white">
              Cashback rewards
            </h3>
            <p className="mt-4 text-sm text-[#E8E8E8]">
              Users earn when they shop.
            </p>
          </div>
          <div className="rounded border border-[#1C1C1C] bg-[#0B0B0B] p-8">
            <h3 className="text-sm font-semibold text-white">
              Posting rewards
            </h3>
            <p className="mt-4 text-sm text-[#E8E8E8]">
              Users earn more when they share products.
            </p>
          </div>
          <div className="rounded border border-[#1C1C1C] bg-[#0B0B0B] p-8">
            <h3 className="text-sm font-semibold text-white">
              Campaign incentives
            </h3>
            <p className="mt-4 text-sm text-[#E8E8E8]">
              Brands can reward engagement and participation.
            </p>
          </div>
          <div className="rounded border border-[#1C1C1C] bg-[#0B0B0B] p-8">
            <h3 className="text-sm font-semibold text-white">Future utility</h3>
            <p className="mt-4 text-sm text-[#E8E8E8]">
              Potential stable reward options such as USDT, expansion into
              coupons, in-store rewards, marketplace features, and broader
              commerce integrations.
            </p>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center sm:mt-12">
          <Button
            onClick={() => setShowOthers(true)}
            className="h-[48px] w-[232px]"
          >
            Get Started
          </Button>
        </div>
      </Container>

      <Modal
        className="hideScrollbar !h-max !max-w-[600px] !pb-6 md:pb-0"
        show={showOthers}
        hide={setShowOthers}
      >
        <ComingSoon
          setShowOthers={setShowOthers}
          detail="The GSM token utility is designed to support cashback, posting rewards, campaign incentives, and future commerce integrations. Stay tuned for early access."
        />
      </Modal>
    </div>
  );
};

export default TokenPowers;

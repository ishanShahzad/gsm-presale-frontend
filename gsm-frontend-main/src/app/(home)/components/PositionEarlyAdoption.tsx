'use client';
import { Button, Container } from '@/components/common';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import Modal from '@/components/common/Modal';
import ComingSoon from '@/components/ui/ComingSoon';

const PositionEarlyAdoption = () => {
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
          <h2 className="h2 mt-4 text-center">
            Position Early Before Wider Ecosystem Adoption
          </h2>
          <p className="mt-4 max-w-[720px] text-center text-sm text-white/80">
            GSM is building a participation-driven commerce ecosystem where
            every purchase and every post can create value. Early participants
            are entering before broader platform activation, app updates, and
            token launch milestones.
          </p>
        </div>
        <div
          className="mx-auto mt-10 flex max-w-[760px] flex-col items-center gap-4 text-center"
          data-aos="fade-up"
        >
          <div className="grid w-full gap-4 sm:grid-cols-2">
            <Button
              onClick={() => setShowOthers(true)}
              className="h-[48px] w-full"
            >
              Buy GSM Before Launch
            </Button>
            <Link href="/whitepaper.pdf" target="_blank" className="w-full">
              <Button className="h-[48px] w-full border border-white bg-transparent text-white hover:bg-white hover:text-black">
                View Whitepaper
              </Button>
            </Link>
          </div>
          <p className="mt-3 max-w-[680px] text-sm text-white/70">
            Join early to secure position before the ecosystem opens more
            broadly. The next wave of value is driven by participation, not just
            purchases.
          </p>
        </div>
      </Container>

      <Modal
        className="hideScrollbar !h-max !max-w-[600px] !pb-6 md:pb-0"
        show={showOthers}
        hide={setShowOthers}
      >
        <ComingSoon
          setShowOthers={setShowOthers}
          detail="Buy GSM before launch to position yourself ahead of the broader ecosystem activation and token utility expansion."
        />
      </Modal>
    </div>
  );
};

export default PositionEarlyAdoption;

'use client';
import { Button, Container } from '@/components/common';
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import Modal from '@/components/common/Modal';
import ComingSoon from '@/components/ui/ComingSoon';

const EarlyAccess = () => {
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
            Early Access
          </p>
          <h2 className="h2 mt-4 text-center">
            Early Access Before Broader Ecosystem Activation
          </h2>
          <p className="mt-4 max-w-[700px] text-center text-sm text-white/80">
            Many of the largest digital ecosystems created the greatest upside
            during their early expansion phases.
          </p>
        </div>
        <div
          className="mx-auto mt-12 grid max-w-[900px] gap-6 lg:grid-cols-2"
          data-aos="fade-up"
        >
          <div className="rounded border border-[#1C1C1C] bg-[#0B0B0B] p-8">
            <h3 className="text-sm font-semibold text-white">
              GSM is currently:
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#E8E8E8]">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-orange"></span>
                Expanding brand integrations
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-orange"></span>
                Finalizing platform infrastructure
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-orange"></span>
                Preparing major app updates
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-orange"></span>
                Structuring ecosystem activation
              </li>
            </ul>
          </div>
          <div className="rounded border border-[#1C1C1C] bg-[#0B0B0B] p-8">
            <h3 className="text-sm font-semibold text-white">
              Position yourself now
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#E8E8E8]">
              As the platform moves closer to launch, early participants are
              positioning themselves before broader exposure and adoption.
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
          detail="As the platform moves closer to launch, early participants are positioning themselves before broader exposure and adoption."
        />
      </Modal>
    </div>
  );
};

export default EarlyAccess;

'use client';
import { Button, Container } from '@/components/common';
import Tick from '@/components/common/Icons/Tick';
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import ImageComponent from '@/components/common/ImageComponent';
import Modal from '@/components/common/Modal';
import ComingSoon from '@/components/ui/ComingSoon';

// const data = [
//   'Turn Brand Hype into Measurable Loyalty',
//   'Capture and Monetize the Resale Economy',
//   'Authenticate Products and Protect Brand Value',
//   'Launch Targeted, Reward-Based Campaigns',
// ];

const BrandGrowth = () => {
  const [showOthers, setShowOthers] = useState(false);
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);
  return (
    <>
      <Container className="mt-12 flex flex-col pb-5 pt-12 lg:flex-row">
        <div className="order-2 flex w-full flex-col items-start lg:order-1 lg:w-[600px]">
          <div className="" data-aos="fade-up">
            <img
              src="/assets/images/home/brands.svg"
              alt=""
              className="mx-auto sm:mx-0"
            />
            <h2 className="h2 mt-4 text-center sm:text-left">
              Turn Everyday Customers Into Brand Ambassadors
            </h2>
            <p className="mt-4">
              Traditional commerce rewards the transaction. GSM rewards the
              transaction AND the influence created after the purchase.
            </p>
          </div>
          <ul
            className="mt-2 space-y-1.5 py-6 text-left text-sm font-normal text-white"
            data-aos="fade-up"
          >
            <li className="flex items-start gap-1 text-[#A6A6A6]">
              <span className="mt-2 block flex-shrink-0">
                <Tick />
              </span>
              Earn cashback for purchases
            </li>
            <li className="flex items-start gap-1 text-[#A6A6A6]">
              <span className="mt-2 block flex-shrink-0">
                <Tick />
              </span>
              Earn additional rewards for posting and sharing products
            </li>
            <li className="flex items-start gap-1 text-[#A6A6A6]">
              <span className="mt-2 block flex-shrink-0">
                <Tick />
              </span>
              Participate in campaigns that increase brand visibility
            </li>
          </ul>
          <div className="mb-5 text-sm text-white/80">
            <p className="font-medium text-white">
              For brands, this creates a new growth loop:
            </p>
            <p className="mt-3 text-lg font-semibold text-white">
              Purchase → Post → Visibility → More Purchases
            </p>
            <p className="mt-3">
              Instead of relying entirely on paid advertising, brands can
              leverage real customers to generate authentic engagement and
              ongoing exposure.
            </p>
          </div>
          <Button
            className="mx-auto w-[230px] sm:mx-0"
            onClick={() => setShowOthers(true)}
          >
            Get Started
          </Button>
        </div>
        <ImageComponent
          src="/assets/images/home/rocket.png"
          alt=""
          // fill
          height={748}
          width={707}
          figClassName="order-1 lg:order-2"
        />
      </Container>
      <Modal
        className="hideScrollbar !h-max !max-w-[600px] !pb-6 md:pb-0"
        show={showOthers}
        hide={setShowOthers}
      >
        <ComingSoon
          setShowOthers={setShowOthers}
          detail="Something transformative is on the horizon. Get ready to experience brands and ownership in an entirely new light."
        />
      </Modal>
    </>
  );
};
export default BrandGrowth;

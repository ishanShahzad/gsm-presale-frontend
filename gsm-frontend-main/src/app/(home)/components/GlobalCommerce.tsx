'use client';
import { Button, Container } from '@/components/common';
import Tick from '@/components/common/Icons/Tick';
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import ImageComponent from '@/components/common/ImageComponent';
import Modal from '@/components/common/Modal';
import ComingSoon from '@/components/ui/ComingSoon';

const GlobalCommerce = () => {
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
              Positioned for a Global Commerce Market
            </h2>
            <p className="mt-4 text-white/80">
              The global affiliate marketing and cashback industries represent
              multi-billion-dollar markets. Platforms that successfully
              influence purchasing behavior at scale have historically achieved
              multi-billion-dollar valuations.
            </p>
            <p className="mt-4 text-white/80">
              GSM is entering this space with an expanded model that combines:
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
              Cashback
            </li>
            <li className="flex items-start gap-1 text-[#A6A6A6]">
              <span className="mt-2 block flex-shrink-0">
                <Tick />
              </span>
              User-generated content
            </li>
            <li className="flex items-start gap-1 text-[#A6A6A6]">
              <span className="mt-2 block flex-shrink-0">
                <Tick />
              </span>
              Influencer-style participation
            </li>
            <li className="flex items-start gap-1 text-[#A6A6A6]">
              <span className="mt-2 block flex-shrink-0">
                <Tick />
              </span>
              Blockchain-powered rewards
            </li>
          </ul>
          <div className="mb-5 text-sm text-white/80">
            <p>
              By connecting commerce with participation-driven growth, GSM is
              positioning itself within one of the largest digital opportunity
              markets globally.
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
          detail="GSM combines cashback, content, participation, and blockchain rewards to scale commerce through real customer activity."
        />
      </Modal>
    </>
  );
};

export default GlobalCommerce;

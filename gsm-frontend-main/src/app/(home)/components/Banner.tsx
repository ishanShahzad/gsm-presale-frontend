'use client';
import { Button } from '@/components/common';
import ImageComponent from '@/components/common/ImageComponent';
import GsmSwiper from '@/components/ui/Swiper';
import React, { forwardRef, useEffect } from 'react';
import AOS from 'aos';
import Link from 'next/link';

const Banner = forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>(
  (props, ref) => {
    useEffect(() => {
      AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
      });
    }, []);
    return (
      <div
        className="relative pt-[120px] text-center sm:pt-[100px]"
        id="main"
        ref={ref}
        {...props}
      >
        <div className="relative border-b border-borderColor pb-14 pt-14">
          <ImageComponent
            figClassName="h-12 w-[160px] mx-auto cursor-text"
            fill
            src="/assets/images/home/new.png"
            alt=""
            className=""
          />
          <div className="px-4" data-aos="fade-up">
            <h1 className="h1 mx-auto mt-4 max-w-[1000px]">
              The Future of Commerce Rewards Starts Here
            </h1>
            <p className="mx-auto mb-5 mt-4 max-w-[1000px] text-center">
              GSM is building a global ecosystem where users earn rewards for
              shopping, sharing products, and driving engagement for brands. By
              combining cashback, affiliate commerce, and blockchain-powered
              rewards, GSM is positioning itself at the intersection of
              e-commerce, social engagement, and Web3 utility.
            </p>
          </div>
          <GsmSwiper />
          <div className="absolute top-0 h-full w-full">
            <div className="mx-auto h-full w-full border-l border-r border-borderColor lg:max-w-[1212px]"></div>
          </div>
          <div
            className="relative z-40 mt-8 flex items-center justify-center gap-4 px-4 xs:flex-col"
            id="sale"
          >
            <Link href={'#sale'}>
              <Button>Buy GSM Before Launch</Button>
            </Link>
            <Link href="/whitepaper.pdf" target="blank">
              <Button className="">Read the Whitepaper</Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-[#868686]">
            Position Early Before Ecosystem Activation
          </p>
        </div>
      </div>
    );
  },
);
Banner.displayName = 'Banner';

export default Banner;

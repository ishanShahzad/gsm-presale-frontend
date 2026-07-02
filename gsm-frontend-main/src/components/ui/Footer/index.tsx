import { Container } from '@/components/common';
// import Facebook from '@/components/common/Icons/Facebook';
import Insta from '@/components/common/Icons/Insta';
import TickTok from '@/components/common/Icons/Ticktok';
import Twitter from '@/components/common/Icons/Twitter';
// import Youtube from '@/components/common/Icons/Youtube';
import Link from 'next/link';
import React from 'react';

const Footer = () => {
  return (
    <div className="border-t border-borderColor pt-5 lg:pt-0">
      <div className="mx-auto h-full w-full pb-10 lg:max-w-[1218px] lg:border-l lg:border-r lg:border-borderColor">
        <Container className="relative lg:max-w-[1120px] lg:border lg:border-borderColor lg:border-t-transparent">
          <img
            src="/assets/images/round.svg"
            alt=""
            className="absolute -left-1.5 -top-2.5 z-20 hidden lg:block"
          />
          <img
            src="/assets/images/round.svg"
            alt=""
            className="absolute -right-1.5 -top-2.5 z-20 hidden lg:block"
          />
          <div className="flex flex-wrap items-center justify-between gap-5 border-borderColor border-t-transparent lg:flex-nowrap lg:p-5 xs:justify-center">
            <p className="">
              <Link href={'/privacy'}>
                <span>Privacy Policy</span> |{' '}
              </Link>
              <Link href={'/Terms-conditions'}>
                {' '}
                <span>Terms & Conditions</span>
              </Link>
            </p>
            <div className="flex items-center gap-5 xs:gap-3">
              <div>
                <span className="text-base text-white"> Contact Info:</span>{' '}
                {``}
                <a
                  href="mailto:info@getstylemoney.com"
                  className="text-base text-white hover:text-gray-300"
                >
                  info@getstylemoney.com
                </a>
              </div>
              <p className="text-base text-white">|</p>
              <p className="text-base text-white">Follow us on</p>
              {/* <Facebook /> */}
              <Link
                href={'https://www.instagram.com/getstylemoney/'}
                target="_blank"
              >
                <Insta />
              </Link>
              {/* <Youtube /> */}
              <Link href={'https://www.tiktok.com/@gsm.token'} target="_blank">
                <TickTok />
              </Link>
              <Link href={'https://x.com/GetStyleMoney'} target="_blank">
                <Twitter />
              </Link>
            </div>
          </div>
        </Container>
        <Container className="relative hidden lg:block lg:max-w-[1160px]">
          <div className="mt-5 h-[1px] w-full bg-borderColor"></div>
          <img
            src="/assets/images/round.svg"
            alt=""
            className="absolute -top-1.5 left-4 z-20 hidden lg:block"
          />
          <img
            src="/assets/images/round.svg"
            alt=""
            className="absolute -top-1.5 right-4 z-20 hidden lg:block"
          />
        </Container>
        <p className="mt-5 text-center">
          {' '}
          © 2025 <Link href="/">Get Style Money.</Link> All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;

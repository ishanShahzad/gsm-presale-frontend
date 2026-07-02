'use client';
import { Container } from '@/components/common';
import React, { useEffect } from 'react';
import AOS from 'aos';

const partners = [
  {
    name: 'Oakley',
    src: '/assets/images/partners/oakley.svg',
    href: 'https://www.oakley.com/en-us',
  },
  {
    name: 'Hanes',
    src: '/assets/images/partners/hanes.png',
    href: 'https://www.hanes.com/',
  },
  {
    name: 'Champion',
    src: '/assets/images/partners/champion.png',
    href: 'https://www.champion.com/',
  },
  {
    name: 'Expedia',
    src: '/assets/images/partners/expedia.png',
    href: 'https://www.expedia.com/',
  },
  {
    name: 'Blackout Coffee',
    src: '/assets/images/partners/blackout.avif',
    href: 'https://www.blackoutcoffee.com/',
  },
  {
    name: 'Hotels.com',
    src: '/assets/images/partners/hotels.svg',
    href: 'https://www.hotels.com/',
  },
  {
    name: 'AliExpress',
    src: '/assets/images/partners/aliexpres.png',
    href: 'https://www.aliexpress.com/',
  },
  {
    name: 'DHgate',
    src: '/assets/images/partners/dhgate.svg',
    href: 'https://www.dhgate.com/',
  },
];

const Styles = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <>
      <div className="border-[#1C1C1C] lg:border-b lg:border-t">
        <Container className="relative border-[#1C1C1C] py-14 lg:border-l lg:border-r">
          <div className="absolute -right-1.5 -top-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
          <div className="absolute -bottom-1.5 -right-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
          <div className="absolute -left-1.5 -top-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
          <div className="absolute -bottom-1.5 -left-1.5 hidden h-3 w-3 rounded-[1px] border-2 border-[#393939] xl:block"></div>
          <h2 className="h2 my-4 text-center" data-aos="fade-up">
            Our Partners
          </h2>
          <div className="mx-auto mt-6 max-w-[800px] space-y-4 px-4 text-center">
            <h3
              className="text-base font-normal text-white/90"
              data-aos="fade-up"
            >
              Access to 350+ Brand Offers | Presale Nearly 80% Complete |
              Featured in Crypto.news, CoinMarketCap, 36Crypto, TechBullion,
              MEXC
            </h3>
            <h3
              className="text-base font-normal text-white/90"
              data-aos="fade-up"
            >
              Brands currently integrated into the GSM platform
            </h3>
          </div>
          <div
            className="m-auto mt-8 flex w-full max-w-[907px] flex-wrap justify-center px-4"
            data-aos="fade-up"
          >
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={partner.name}
                className="flex items-center justify-center border border-[#1C1C1C] px-[15px] py-6 transition-opacity hover:opacity-80"
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="max-h-14 w-full max-w-[120px] object-contain"
                />
              </a>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
};
export default Styles;

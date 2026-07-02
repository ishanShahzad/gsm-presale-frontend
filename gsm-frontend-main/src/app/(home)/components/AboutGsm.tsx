'use client';
import { Container } from '@/components/common';
import ImageComponent from '@/components/common/ImageComponent';
import React, { useEffect } from 'react';
import AOS from 'aos';

const AboutGsm = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);
  return (
    <>
      <div className="py-20">
        <Container>
          <div
            className="mx-auto flex w-full max-w-[720px] flex-col items-center"
            data-aos="fade-up"
          >
            <img src="/assets/images/about.svg" alt="" />
            <h2 className="h2 mt-4">Introducing GSM</h2>
            <h2 className="h2 !text-[#868686]">Get Style Money</h2>
            <p className="mt-4 text-center">
              GSM is a two-phase ecosystem combining blockchain, AI, and fashion
              rewards. Our mission? Turn your everyday style into a money-making
              opportunity.
            </p>
          </div>
          <div className="mt-5 grid w-full max-w-[1160px] grid-cols-2 gap-2 sm:mt-10 md:mt-16 md:grid-cols-3">
            <div className="space-y-2">
              <ImageComponent
                src="/assets/images/aboutimg1.svg"
                height={415}
                width={381}
                data-aos="fade-up"
              />
              <ImageComponent
                src="/assets/images/aboutimg2.svg"
                height={415}
                width={381}
                data-aos="fade-up"
              />
            </div>
            <div className="">
              <ImageComponent
                src="/assets/images/aboutimg3.svg"
                height={835}
                width={381}
                data-aos="fade-up"
              />
            </div>
            <div
              className="col-span-2 flex flex-row gap-2 md:col-span-1 md:flex-col md:gap-0 md:space-y-2"
              data-aos="fade-up"
            >
              <ImageComponent
                src="/assets/images/aboutimg4.svg"
                height={415}
                width={381}
                data-aos="fade-up"
              />
              <ImageComponent
                src="/assets/images/aboutimg5.svg"
                height={415}
                width={381}
                data-aos="fade-up"
              />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default AboutGsm;

'use client';
import { Button, Container } from '@/components/common';
import Tick from '@/components/common/Icons/Tick';
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import ImageComponent from '@/components/common/ImageComponent';
import Modal from '@/components/common/Modal';
import ComingSoon from '@/components/ui/ComingSoon';

const data = [
  'Reward distribution',
  'Cashback incentives',
  'User engagement campaigns',
  'Ecosystem participation',
  'Future marketplace, cashback, and commerce integrations',
];

const FashionBlockchain = () => {
  const [showOthers, setShowOthers] = useState(false);
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);
  return (
    <>
      <Container className="mt-12 flex flex-col border-t border-borderColor pb-5 pt-12 lg:flex-row">
        <ImageComponent
          src="/assets/images/home/fashion.png"
          alt=""
          // fill
          height={598}
          width={672}
          figClassName=""
        />
        <div className="flex w-full flex-col items-start lg:w-[650px] xl:flex-shrink-0">
          <div className="" data-aos="fade-up">
            <img
              src="/assets/images/home/support.svg"
              alt=""
              className="mx-auto sm:mx-0"
            />
            <h2 className="h2 mt-4 text-center sm:text-left">
              Built Around Real Utility, Not Just Speculation
            </h2>
            <p className="mt-4">
              The GSM ecosystem is designed around measurable activity.
            </p>
          </div>
          <ul
            className="mt-2 space-y-1.5 py-6 text-left text-sm font-normal text-white"
            data-aos="fade-up"
          >
            {data.map((item, index) => {
              return (
                <li
                  key={index}
                  className="flex items-start gap-1 text-[#A6A6A6]"
                >
                  <span className="mt-2 block flex-shrink-0">
                    <Tick />
                  </span>
                  {item}
                </li>
              );
            })}
          </ul>
          <Button
            className="mx-auto w-[230px] sm:mx-0"
            onClick={() => setShowOthers(true)}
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
          detail="A carefully crafted future for fashion ownership and rewards is about to unfold. Position yourself at the forefront of a rapidly growing ecosystem."
        />
      </Modal>
    </>
  );
};
export default FashionBlockchain;

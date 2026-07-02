'use client';
import { Container } from '@/components/common';
import ImageComponent from '@/components/common/ImageComponent';
import FaqComponent from '@/components/ui/FaqComponent/FaqComponent';
import React, { forwardRef, useEffect } from 'react';
import AOS from 'aos';

// const FaqMain = () => {
const FaqMain = forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>(
  (props, ref) => {
    useEffect(() => {
      AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
      });
    }, []);
    return (
      <>
        <div className="py-20" ref={ref} {...props} id="faq">
          <Container>
            <div className="mx-auto flex w-full max-w-[720px] flex-col items-center">
              <img src="/assets/images/faq.svg" alt="" />
              <h2
                className="h2 mt-4 text-center !text-white"
                data-aos="fade-up"
              >
                Frequently Asked Questions
              </h2>
            </div>
            <div className="mt-16 flex flex-col items-center gap-[76px] sm:gap-4 lg:flex-row">
              <ImageComponent
                src="/assets/images/faqimg.png"
                height={592}
                width={550}
                className="max-h-[580px]"
              />
              <div className="w-full max-w-[600px]">
                <FaqComponent />
              </div>
            </div>
          </Container>
        </div>
      </>
    );
  },
);
FaqMain.displayName = 'FaqMain';

export default FaqMain;

'use client';
import { Button, Container } from '@/components/common';
import ImageComponent from '@/components/common/ImageComponent';
import React, { useEffect } from 'react';
import AOS from 'aos';
import Link from 'next/link';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';

const JoinGsm = () => {
  const { setShowAuthFlow, primaryWallet } = useDynamicContext();
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <>
      <div className="xl:border-b xl:border-t xl:border-[#1f1c1c]">
        <div className="mx-auto w-full max-w-[1480px] bg-cover 2xl:bg-[url(/assets/images/background.png)]">
          <Container>
            <div
              className="mx-auto flex w-full max-w-[1008px] flex-col items-center py-12 2xl:border-l 2xl:border-r 2xl:border-[#1f1c1c]"
              data-aos="fade-up"
            >
              <h2 className="h2 text-center">
                Position Yourself Early in the Future of Reward-Based Commerce
              </h2>
              <p className="mt-6 text-center">
                Get ecosystem updates, launch announcements, and early access to
                the next generation of cashback, commerce, and
                blockchain-powered rewards.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4 rounded-none">
                <Link href="/#sale">
                  <Button>Join Presale</Button>
                </Link>
                {!primaryWallet?.isConnected && (
                  <Button
                    className=""
                    variant="outline"
                    onClick={() => setShowAuthFlow(true)}
                  >
                    Connect Your Wallet
                  </Button>
                )}

                {/* <Button>Download White Paper</Button> */}
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <ImageComponent
                  src="/assets/images/googleplay.svg"
                  height={40}
                  width={140}
                />
                <ImageComponent
                  src="/assets/images/appstore.svg"
                  height={59}
                  width={140}
                />
              </div>
            </div>
            {/* <div className="pb-10">
              <ImageComponent
                src="/assets/images/joinimg.png"
                height={414}
                width={1008}
                className="mx-auto"
              />
            </div> */}
          </Container>
        </div>
      </div>
    </>
  );
};

export default JoinGsm;

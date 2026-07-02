import Button from '@/components/common/Button';
import Link from 'next/link';
import React from 'react';
interface Iprops {
  // heading?: string;
  detail?: string;
  setShowOthers?: any;
}
const ComingSoon = ({ detail, setShowOthers }: Iprops) => {
  return (
    <div className="m-auto xs:mt-8">
      <h2 className="text-center font-wix text-[36px] text-primary sm:text-[40px] lg:text-[50px]">
        Coming Soon
      </h2>
      {/* <h3 className="mt-4 text-center text-[28px] font-semibold text-[#868686] sm:text-3xl">
        {' '}
        Empower the Artists You Love
      </h3> */}
      <p className="mx-auto mt-3 w-[85%] pb-6 text-center !text-lg !font-normal sm:mt-5 sm:text-xl">
        {' '}
        {detail
          ? detail
          : `Earn rewards with GSM by wearing and sharing your favorite brands. Get
        exclusive perks like early access to drops, VIP invites, and verified
        ownership of your clothes. Resell with added benefits and turn your
        style into real value. Stay tuned for GSM!`}
      </p>
      <div className="flex w-full items-center justify-center">
        <Link href="/#sale">
          <Button className="capitalize" onClick={() => setShowOthers(false)}>
            {' '}
            Join Presale
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ComingSoon;

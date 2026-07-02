import React from 'react';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { DynamicWidget } from '@dynamic-labs/sdk-react-core';
import Link from 'next/link';
import { Button } from '@/components/common';

const Header = ({ setSidebarOpen }: any) => {
  return (
    <div className="sticky top-0 z-40 flex h-[5rem] shrink-0 items-center gap-x-4 border-b border-borderColor px-4 py-4 sm:gap-x-6 sm:px-6 lg:px-8">
      <button
        onClick={() => setSidebarOpen(true)}
        className="-m-2.5 p-2.5 text-white lg:hidden"
      >
        <span className="sr-only">Open sidebar</span>
        <Bars3Icon aria-hidden="true" className="h-6 w-6 text-white" />
      </button>

      <div aria-hidden="true" className="h-6 w-px bg-gray-900/10 lg:hidden" />

      <div className="flex w-full flex-1 items-center justify-between gap-x-4 lg:gap-x-6">
        <Link href="/" className="hidden xl:block">
          <img
            src="/assets/images/logo.svg"
            alt=""
            className="!z-10 block h-[75px] w-[100px] flex-shrink-0 cursor-pointer object-contain"
          />
        </Link>
        <div className="block">
          <DynamicWidget
            variant="modal"
            innerButtonComponent={
              <Button className="AtConnect">Connect Wallet</Button>
            }
            buttonClassName="!bg-[#C9FA49] !text-[#333333] font-bold rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;

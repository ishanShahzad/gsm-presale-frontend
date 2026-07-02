import React from 'react';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ImageComponent from '@/components/common/ImageComponent';
import Claim from '@/components/common/Icons/Claim';
import Transaction from '@/components/common/Icons/Transaction';

const navigation = [
  {
    name: 'Transactions',
    href: '/admin/transactions',
    icon: <Transaction />,
    current: true,
  },
  {
    name: 'All Users',
    href: '/admin/user',
    icon: <Claim />,
    current: false,
  },
  {
    name: 'Claim Requests',
    href: '/admin/claim-requests',
    icon: <Claim />,
    current: false,
  },
];

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <div className="AtScrollHide flex grow flex-col overflow-y-auto bg-black">
      <Link
        href="/"
        className="flex h-[4.5rem] shrink-0 items-center gap-4 border-b border-borderColor bg-black py-[39px] pl-4"
      >
        <ImageComponent
          src="/assets/images/logo.svg"
          figClassName="h-[70px] w-[100px]"
          fill
          alt="logo"
          // width={148}
          // height={40
          priority
          className="cursor-pointer object-contain"
        />
        {/* <h2 className="text-2xl font-bold text-white">Admin</h2> */}
      </Link>
      <nav className="flex flex-1 flex-col gap-5 p-4">
        <ul role="list" className="space-y-2.5">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link href={item.href}>
                <div
                  className={clsx(
                    pathname.includes(item.href)
                      ? 'border-2 border-[#FF6E00] bg-[#b0ce47]/10'
                      : '',
                    'group flex items-center justify-between gap-x-2.5 rounded-sm px-3 py-2 text-base font-bold leading-6',
                  )}
                >
                  <div
                    className={clsx(
                      pathname.includes(item.href)
                        ? 'text-[#FF6E00]'
                        : 'text-white',
                      'flex items-center gap-x-2.5',
                    )}
                  >
                    <i
                      className={clsx(
                        pathname.includes(item.href)
                          ? 'text-[#FF6E00]'
                          : 'text-white',
                        '',
                      )}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </i>
                    <span className="mt-1">{item.name}</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;

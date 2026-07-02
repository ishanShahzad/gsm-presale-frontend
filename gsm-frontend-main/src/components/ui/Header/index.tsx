'use client';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import Link from 'next/link';
import { DynamicWidget } from '@dynamic-labs/sdk-react-core';
const Navigation = [
  {
    name: 'Introduction',
    href: `/`,
  },
  {
    name: 'Tokenomics',
    href: `/#tokenomics`,
  },
  {
    name: 'Future Roadmap',
    href: `/#roadmap`,
  },
  {
    name: 'FAQ',
    href: `/#faq`,
  },
  {
    name: 'Whitepaper',
    href: `/whitepaper.pdf`,
    // href: `https://gsm-2.gitbook.io/gsm-white-paper`,
  },
];
interface HeaderProps {
  activeTab?: number;
  setActiveTab: Dispatch<SetStateAction<number>>;
}
const Header = ({ activeTab, setActiveTab }: HeaderProps) => {
  const [navbar, setNavbar] = useState(false);
  const [scrollBackground, setScrollBackground] = useState(false);
  const [isScrolledDown] = useState(false);
  useEffect(() => {
    if (navbar) {
      if (typeof window !== 'undefined') {
        document.body.classList.add('no-scroll');
      }
    } else {
      if (typeof window !== 'undefined') {
        document.body.classList.remove('no-scroll');
      }
    }
  }, [navbar]);
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = typeof window !== 'undefined' ? window.scrollY : 0;
      if (scrollPosition > 10) {
        setScrollBackground(true);
      } else {
        setScrollBackground(false);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="fixed z-50 h-auto w-full border-borderColor bg-[#080808] sm:h-[100px] lg:h-[120px] lg:border-b">
      <div
        className={` ${
          isScrolledDown ? `top-0` : `top-0`
        } relative mx-auto w-full border-t-0 border-borderColor px-4 py-3 duration-300 ease-linear lg:max-w-[1212px] lg:border lg:border-b-0 lg:px-10 lg:py-6`}
      >
        <img
          src="/assets/images/round.svg"
          alt=""
          className="absolute -bottom-1.5 -left-1.5 z-20"
        />
        <img
          src="/assets/images/round.svg"
          alt=""
          className="absolute -bottom-1.5 -right-1.5 z-20"
        />
        <div
          className={` ${
            scrollBackground ? 'mt-0' : ''
          } flex h-full items-center justify-between`}
        >
          <div
            className={` ${
              scrollBackground ? '' : ''
            } flex w-full items-center justify-between lg:block lg:w-auto`}
          >
            <Link href="/">
              <img
                src="/assets/images/logo.svg"
                alt="logo"
                className="xs:h-[50px]"
              />
            </Link>

            <div className="flex items-center gap-3 lg:hidden">
              {/* <DynamicWidget
                innerButtonComponent={
                  <button className="py-5">Login / SignUp</button>
                }
              /> */}
              <button
                className="relative z-50 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-primary p-1.5 text-[#080808] outline-none"
                onClick={() => setNavbar(!navbar)}
              >
                {navbar ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-[#080808]"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293
                       4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-[#080808]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
          {/* bg-[#FFFFFF17] */}
          <div
            className={`bgBlur absolute left-0 top-20 flex items-center border-t bg-[#0A0D1FCC]/20 duration-300 ease-linear sm:top-[100px] lg:relative lg:top-0 lg:border-none lg:bg-transparent ${
              navbar
                ? 'h-[95vh] w-full overflow-auto border-borderColor py-6 lg:h-auto lg:w-auto lg:overflow-visible'
                : 'right-0 mt-0 h-[95vh] w-0 overflow-hidden border-transparent px-0 lg:h-auto lg:w-auto lg:overflow-visible'
            } `}
          >
            <ul className="relative top-0 flex h-full w-full flex-col items-center justify-start gap-0 space-y-12 font-display font-medium lg:flex-row lg:gap-10 lg:space-y-0">
              {Navigation?.map((item, i) => (
                <Link
                  href={item.href}
                  key={i}
                  target={item.name === 'Whitepaper' ? '_blank' : '_self'}
                >
                  <li
                    role="button"
                    className={`${
                      activeTab === i
                        ? 'text-primary hover:brightness-110'
                        : 'text-white/60 hover:text-primary hover:brightness-110'
                    } cursor-pointer whitespace-nowrap text-sm font-medium`}
                    onClick={() => {
                      setNavbar(false);
                      setActiveTab(i);
                    }}
                  >
                    {item.name}
                  </li>
                </Link>
              ))}
              <div className="block lg:hidden">
                <DynamicWidget
                  innerButtonComponent={<button>Login / SignUp</button>}
                />
              </div>
            </ul>
          </div>
          <div className="hidden lg:block">
            <DynamicWidget
              innerButtonComponent={<button>Login / SignUp</button>}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;

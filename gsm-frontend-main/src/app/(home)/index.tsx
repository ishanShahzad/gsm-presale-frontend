'use client';
import { Header } from '@/components/ui';
import { useEffect, useRef, useState } from 'react';
import Banner from './components/Banner';
import Tokenomics from './components/Tokenomics';
import Styles from './components/Styles';
// import AboutGsm from './components/AboutGsm';
import PreSale from './components/PreSale/Index';
import TokenLaunch from './components/TokenLaunch';
import EarlyAccess from './components/EarlyAccess';
import TokenPowers from './components/TokenPowers';
import GlobalCommerce from './components/GlobalCommerce';
import PositionEarlyAdoption from './components/PositionEarlyAdoption';
import RoadMap from './RoadMap';
import FaqMain from './components/FaqMain';
import JoinGsm from './components/JoinGsm';
import { usePathname } from 'next/navigation';
import generateMetadata from '@/lib/metadata';
import TrueValues from './components/TrueValues';
import BrandGrowth from './components/BrandGrowth';
import FashionBlockchain from './components/FashionBlockchain';
export const metadata = generateMetadata();
const Home = () => {
  const [ActiveTab, setActiveTab] = useState(0);
  const pathName = usePathname();
  const isAdminRoute = pathName.includes('/admin');
  const mainRef = useRef(null);
  const tokenomicsRef = useRef(null);
  const roadMapRef = useRef(null);
  const faqRef = useRef(null);
  const whitepaper = useRef(null);
  const Navigation = [
    {
      name: 'Introduction',
      href: `/`,
      id: 'main',
      ref: mainRef,
    },
    {
      name: 'Tokenomics',
      href: `/#tokenomics`,
      id: 'tokenomics',
      ref: tokenomicsRef,
    },
    {
      name: 'Future Roadmap',
      href: `/#roadmap`,
      id: 'roadmap',
      ref: roadMapRef,
    },
    {
      name: 'FAQ',
      href: `/#faq`,
      id: 'faq',
      ref: faqRef,
    },
    {
      name: 'Whitepaper',
      href: `#`,
      ref: whitepaper,
    },
  ];
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5, // Adjust this value as needed
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Navigation.findIndex(
            (nav) => nav.ref.current === entry.target,
          );
          if (index !== -1) {
            setActiveTab(index);
          }
        }
      });
    }, options);

    // Observe each section
    Navigation.forEach((nav) => {
      if (nav.ref.current) {
        observer.observe(nav.ref.current);
      }
    });

    return () => {
      // Cleanup the observer on unmount
      observer.disconnect();
    };
  }, []);
  return (
    <>
      <meta name="robots" content="index" />
      <meta
        name="title"
        content="Get Paid to Style Up | Earn Crypto with Fashion | GSM Coin"
      />
      <title>Get Paid to Style Up | Earn Crypto with Fashion | GSM Coin</title>
      <meta
        name="description"
        content="Turn your fashion into crypto! GSM blends AI, fashion & blockchain to reward your style, earn tokens, access drops, and get paid for wearing brands."
      />
      <meta
        name="keywords"
        content="fashion crypto, earn crypto fashion, style to earn, get paid to style up, wear to earn, fashion rewards, gsm coin, gsm token, fashion blockchain, ai fashion, fashion tech, authenticate fashion, resale fashion, brand loyalty, crypto rewards, presale crypto, fashion campaigns, GSM, Get Style Money, style rewards, earn from style"
      />
      <link rel="canonical" href="https://presale.getstylemoney.com/" />
      <meta property="og:locale" content="en_US" />
      <meta
        property="og:title"
        content="Get Paid to Style Up | Earn Crypto with Fashion | GSM Coin"
      />
      <meta
        property="og:description"
        content="Turn your fashion into crypto! GSM blends AI, fashion & blockchain to reward your style, earn tokens, access drops, and get paid for wearing brands."
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://presale.getstylemoney.com/" />
      <meta
        property="og:image"
        content="https://getstylemoney.com/assets/images/link-preview.png"
      />
      <meta name="twitter:url" content="https://presale.getstylemoney.com/" />
      <meta
        name="twitter:title"
        content="Get Paid to Style Up | Earn Crypto with Fashion | GSM Coin"
      />
      <meta
        name="twitter:description"
        content="Turn your fashion into crypto! GSM blends AI, fashion & blockchain to reward your style, earn tokens, access drops, and get paid for wearing brands."
      />
      <meta
        name="twitter:image"
        content="https://getstylemoney.com/assets/images/link-preview.png"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image:alt" content="GSM Coin" />
      {!isAdminRoute && (
        <Header activeTab={ActiveTab} setActiveTab={setActiveTab} />
      )}
      <Banner ref={mainRef} />
      <PreSale />
      <Styles />
      {/* <AboutGsm /> */}
      <TokenLaunch />
      <TrueValues />
      <BrandGrowth />
      <FashionBlockchain />
      <EarlyAccess />
      <GlobalCommerce />
      <TokenPowers />
      <PositionEarlyAdoption />
      <Tokenomics ref={tokenomicsRef} />
      <RoadMap ref={roadMapRef} />
      <FaqMain ref={faqRef} />
      <JoinGsm />
    </>
  );
};

export default Home;

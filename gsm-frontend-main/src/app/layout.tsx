'use client';
import React from 'react';
import { Inter, Wix_Madefor_Display } from 'next/font/google';
import 'aos/dist/aos.css';
import './styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';
import AppProvider from '@/providers/AppProvider';
import { Footer } from '@/components/ui';
import { ToastContainer } from 'react-toastify';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});
const Wix_Madefor = Wix_Madefor_Display({
  subsets: ['latin'],
  variable: '--font-wix',
  display: 'swap',
  adjustFontFallback: false,
});
// const Gordita = localFont({
//   src: [
//     {
//       path: '../../public/assets/fonts/Gordita-Regular.woff2',
//       weight: '400',
//       style: 'normal',
//     },
//     {
//       path: '../../public/assets/fonts/Gordita-Medium.woff2',
//       weight: '500',
//       style: 'normal',
//     },
//     {
//       path: '../../public/assets/fonts/Gordita-Bold.woff2',
//       weight: '700',
//       style: 'normal',
//     },
//   ],
//   variable: '--gordita',
// });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathName = usePathname();
  const isAdminRoute = pathName.includes('/admin');

  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="/assets/favicon-16x16.png"
          sizes="16x16"
          type="image/png"
        />
        <link
          rel="icon"
          href="/assets/favicon-32x32.png"
          sizes="32x32"
          type="image/png"
        />
        <link
          rel="icon"
          href="/assets/favicon-64x64.png"
          sizes="64x64"
          type="image/png"
        />
        <link
          rel="icon"
          href="/assets/favicon-96x96.png"
          sizes="96x96"
          type="image/png"
        />
        <link
          rel="icon"
          href="/assets/favicon-180x180.png"
          sizes="180x180"
          type="image/png"
        />
        <link
          rel="icon"
          href="/assets/favicon-512x512.png"
          sizes="512x512"
          type="image/png"
        />
        <link rel="apple-touch-icon" href="/assets/favicon-180x180.png" />
        <meta
          name="google-site-verification"
          content="tcxD0cjYMGKQSE6ThF9uOHZ0_b2TdHiep0sO13ti1hQ"
        />

        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),
                  dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5MB23CL6');
          `,
          }}
        />

        {/* End Google Tag Manager */}
      </head>
      <body
        suppressHydrationWarning={true}
        className={cn(
          'min-h-screen bg-[#080808] font-display antialiased',
          inter.variable,
          Wix_Madefor.variable,
        )}
      >
        {/* <!-- Google Tag Manager (noscript) --> */}
        <noscript>
          <iframe
            title="google tag manager"
            src="https://www.googletagmanager.com/ns.html?id=GTM-5MB23CL6"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        {/* <!-- End Google Tag Manager (noscript) -- */}

        <AppProvider>
          <ToastContainer position="top-center" />
          {children}
          {!isAdminRoute && <Footer />}
        </AppProvider>
      </body>
    </html>
  );
}

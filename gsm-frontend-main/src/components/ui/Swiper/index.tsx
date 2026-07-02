import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import ImageComponent from '@/components/common/ImageComponent';

const GsmSwiper = () => {
  const Data = [
    {
      src: '/assets/images/bannerslider/cheerful-young-women-taking-selfie-outdoors-2026-01-05-04-52-03-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/happy-women-shopping-in-the-city-together-2026-03-16-02-45-47-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/man-shopping-for-stylish-clothes-in-modern-boutiqu-2026-01-08-08-13-00-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/portrait-of-male-fashion-designer-in-design-studio-2026-01-09-09-22-34-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/shopping-with-coffee-two-people-enjoying-urban-st-2026-01-08-23-20-28-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/time-to-travel-concept-with-airplane-and-clock-2026-03-24-00-24-00-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/cheerful-young-women-taking-selfie-outdoors-2026-01-05-04-52-03-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/happy-women-shopping-in-the-city-together-2026-03-16-02-45-47-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/man-shopping-for-stylish-clothes-in-modern-boutiqu-2026-01-08-08-13-00-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/portrait-of-male-fashion-designer-in-design-studio-2026-01-09-09-22-34-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/shopping-with-coffee-two-people-enjoying-urban-st-2026-01-08-23-20-28-utc.jpg',
    },
    {
      src: '/assets/images/bannerslider/time-to-travel-concept-with-airplane-and-clock-2026-03-24-00-24-00-utc.jpg',
    },
  ];
  return (
    <div className="relative mt-3 overflow-hidden opacity-80">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={3.8}
        spaceBetween={20}
        centeredSlides={true}
        loop={true}
        speed={600}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        className="!overflow-hidden"
        breakpoints={{
          320: {
            slidesPerView: 1, // For very small screens (mobile)
            spaceBetween: 10,
          },
          540: {
            slidesPerView: 2.5, // For very small screens (mobile)
            spaceBetween: 10,
          },
          768: {
            slidesPerView: 3.4, // For tablets and small desktops
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 4.2, // For larger desktops and above
            spaceBetween: 10,
          },
          1285: {
            slidesPerView: 5.2, // For larger desktops and above
            spaceBetween: 10,
          },
        }}
      >
        {Data.map((item, index) => (
          <SwiperSlide key={index} className="relative flex justify-center">
            <div className="relative">
              <ImageComponent
                src={item.src}
                className="object-cover"
                figClassName="h-[265px] w-full"
                fill
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="AtRadial absolute bottom-0 left-0 z-20 h-[200%] w-full"></div>
    </div>
  );
};

export default GsmSwiper;

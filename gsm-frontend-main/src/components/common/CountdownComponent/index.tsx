'use client';
import React from 'react';
//@ts-ignore
import Countdown, { CountdownRenderProps } from 'react-countdown';
//@ts-ignore
import Odometer from 'react-odometerjs';
//@ts-ignore
import 'odometer/themes/odometer-theme-default.css';
import Circles from '../Circles';
interface CountdownProps {
  date: Date | number;
  className?: string;
  size?: string;
  charSize?: string;
}
const CountdownComponent: React.FC<CountdownProps> = ({
  date,
  className,
  size,
  charSize,
}) => {
  function addLeadingZeros(value: number) {
    return value < 10 ? `0${value}` : value.toString();
  }
  const renderer = ({
    days,
    hours,
    minutes,
    seconds,
  }: CountdownRenderProps) => {
    const timeStyle = `${size || ''} text-[#868686A3]/60 text-[24px] sm:text-[30px]`;
    const charStyle = `${charSize || ''} font-normal text-base text-[#868686A3]/60`;
    return (
      <div
        className={`${className || ''} mt-7 flex w-full flex-row items-center justify-center gap-4 px-2.5 sm:gap-6`}
      >
        <div className="relative flex w-[70px] flex-shrink-0 flex-col items-center justify-center border border-borderColor py-2 sm:w-[80px]">
          <div className={timeStyle}>
            <Odometer
              value={Number(addLeadingZeros(days))}
              duration={500}
              format="dd"
              theme="default"
            />
          </div>
          <p className={charStyle}>Days</p>
          <Circles />
        </div>

        {/* <span className="mt-2 text-3xl text-white">:</span> */}
        <div className="relative flex w-[70px] flex-shrink-0 flex-col items-center justify-center border border-borderColor py-2 sm:w-[80px]">
          <div className={timeStyle}>
            <Odometer
              value={Number(addLeadingZeros(hours))}
              duration={500}
              format="dd"
              theme="default"
            />
          </div>
          <p className={charStyle}>Hours</p>
          <Circles />
        </div>
        {/* <span className="mt-2 text-3xl text-white">:</span> */}
        <div className="sm:w-[80px]flex-shrink-0 relative flex w-[70px] flex-shrink-0 flex-col items-center justify-center border border-borderColor py-2">
          <div className={timeStyle}>
            <Odometer
              value={Number(addLeadingZeros(minutes))}
              duration={500}
              format="dd"
              theme="default"
            />
          </div>
          <p className={charStyle}>Mins</p>
          <Circles />
        </div>
        {/* <span className="mt-2 text-3xl text-white">:</span> */}
        <div className="sm:w-[80px]flex-shrink-0 relative flex w-[70px] flex-shrink-0 flex-col items-center justify-center border border-borderColor py-2">
          <div className={timeStyle}>
            <Odometer
              value={Number(addLeadingZeros(seconds))}
              duration={500}
              format="dd"
              theme="default"
            />
          </div>
          <p className={charStyle}>Secs</p>
          <Circles />
        </div>
      </div>
    );
  };
  return (
    <Countdown
      date={typeof date === 'number' ? new Date(date) : date}
      renderer={renderer}
    />
  );
};
export default CountdownComponent;

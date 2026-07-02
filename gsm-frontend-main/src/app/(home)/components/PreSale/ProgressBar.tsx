import React from 'react';

const ProgressBar = ({ percentage }: { percentage: number }) => {
  return (
    <div className="relative mt-2 h-5 w-full bg-[#272727]">
      <div
        style={{
          width: `${percentage}%`,
        }}
        className={`h-full w-[${percentage}%] bg-orange`}
      ></div>
      <span className="absolute right-3 top-0.5 z-20 text-xs font-medium text-orange">
        {percentage}% Sold
      </span>
    </div>
  );
};

export default ProgressBar;

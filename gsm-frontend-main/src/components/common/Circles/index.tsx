import React from 'react';

const Circles = () => {
  return (
    <>
      <img
        src="/assets/images/round.svg"
        alt=""
        className="absolute -bottom-1 -left-1 z-20"
      />
      <img
        src="/assets/images/round.svg"
        alt=""
        className="absolute -bottom-1 -right-1 z-20"
      />
      <img
        src="/assets/images/round.svg"
        alt=""
        className="absolute -right-1 -top-1 z-20"
      />
      <img
        src="/assets/images/round.svg"
        alt=""
        className="absolute -left-1 -top-1 z-20"
      />
    </>
  );
};

export default Circles;

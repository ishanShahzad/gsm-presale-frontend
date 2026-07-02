import Loader from '@/components/common/Loader';
import React from 'react';

const WertInitializing = () => {
  return (
    <div className="mb-pb-8 flex flex-col items-center justify-center gap-4 pb-5 text-center">
      <Loader loading={true} size={50} />
      <h2 className="text-3xl text-primary sm:text-3xl">Please wait</h2>
      <p className="text-xl text-primary">
        We are initializing the payment widget.
      </p>
    </div>
  );
};

export default WertInitializing;

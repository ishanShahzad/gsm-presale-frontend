import React from 'react';

interface WalletAddressProps {
  address: string;
}

const TruncateAddress: React.FC<WalletAddressProps> = ({ address }) => {
  if (!address) {
    return '--';
  }
  if (address.length <= 6) {
    return <span>{address}</span>;
  }
  return <span>{`${address.slice(0, 4)}...${address.slice(-4)}`}</span>;
};

export default TruncateAddress;

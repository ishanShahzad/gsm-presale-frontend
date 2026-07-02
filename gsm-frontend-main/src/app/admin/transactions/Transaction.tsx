'use client';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import Table from '@/components/common/Table';
import { transactionsService } from '@/services/transaction.service';
import { formatNumber, formatTimestamp } from '@/lib/utils';
import Search from '@/components/ui/Search';
import { PiCopySimpleLight } from 'react-icons/pi';
import dynamic from 'next/dynamic';

const columns = [
  { header: 'Date', accessor: 'date' },
  { header: 'Email', accessor: 'email' },
  { header: 'Coins', accessor: 'tokens' },
  { header: 'Tx Hash', accessor: 'hash' },
  { header: 'Wallet Address', accessor: 'walletAddress' },
  { header: 'Purchase', accessor: 'purchase' },
  { header: 'Amount Paid', accessor: 'amountPaid' },
  // { header: 'Amount in USD', accessor: 'amountUsd' },
];
const TruncateAddressAddress = dynamic(
  () => import('@/components/ui/TruncateAddress'),
  {
    ssr: false,
  },
);
const Transaction = () => {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [copy, setCopy] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    searchQuery: '',
  });

  const queryFilters = {
    address: filters.searchQuery,
    limit,
    page,
  };

  const { data, isLoading } = useQuery({
    queryKey: ['transactions', queryFilters],
    queryFn: () => transactionsService.getTransactions(queryFilters),
  });

  const transactions = data?.data?.data?.data;
  const copyToClipboard = (text: any, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopy(id);
      setTimeout(() => {
        setCopy(null);
      }, 1000);
    });
  };
  const TableData = transactions?.map((transaction: any) => {
    return {
      date: formatTimestamp(transaction?.timestamp),
      tokens: transaction?.tokens ? formatNumber(transaction.tokens, 4) : '-',
      walletAddress: (
        <>
          {transaction?.address ? (
            <>
              <TruncateAddressAddress address={transaction?.address} />
              <button
                onClick={() =>
                  copyToClipboard(transaction?.address, transaction?._id)
                }
                className="ml-2 cursor-pointer text-blue-500"
                title="Copy address"
              >
                {copy === transaction?._id ? (
                  <span className="text-green-500">Copied</span>
                ) : (
                  <span className="text-blue-500">
                    <PiCopySimpleLight />
                  </span>
                )}
              </button>
            </>
          ) : (
            '-'
          )}
        </>
      ),
      email: transaction?.email || '-',
      purchase:
        transaction?.type === 'blockchain' ? 'Crypto Payment' : 'Card Payment ',
      hash: (
        <>
          {transaction?.txHash ? (
            <a
              rel="noreferrer"
              target="_blank"
              href={`https://basescan.org/tx/${transaction?.txHash}`}
              className="mt-6 cursor-pointer text-center text-base text-primary sm:text-xl"
            >
              <TruncateAddressAddress address={transaction?.txHash} />
            </a>
          ) : (
            '-'
          )}
        </>
      ),

      stage: transaction?.stage == 0 && 'Presale',
      amountPaid: (
        <div className="flex items-center gap-2 text-white">
          USD
          <p className="mt-1 leading-none">{transaction?.amount || '-'}</p>
        </div>
      ),
    };
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, searchQuery: e.target.value });
  };

  const handlePageChange = (page: number) => {
    setPage(page);
  };
  const initialPage = data?.data?.data?.page || 1;
  const totalPages = data?.data?.data?.totalPages || 0;

  return (
    <>
      <div>
        <div className="flex justify-between gap-4">
          <h2 className="4xl:text-[26px] mb-2 text-[22px] font-bold text-primary lg:text-2xl">
            All Transactions
          </h2>
          <Search
            value={filters.searchQuery}
            onChange={handleInputChange}
            className="w-full sm:w-[320px]"
            placeholder="Search by address"
          />
        </div>
        <Table
          noDataMessage="No Transaction Available"
          data={TableData || []}
          columns={columns}
          lastRowColumnCount={5}
          loading={isLoading}
          onPageChange={handlePageChange}
          initialPage={initialPage}
          totalPages={totalPages}
        />
      </div>
    </>
  );
};

export default Transaction;

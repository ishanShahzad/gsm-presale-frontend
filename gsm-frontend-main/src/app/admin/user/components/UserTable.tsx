'use client';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import Table from '@/components/common/Table';
import Search from '@/components/ui/Search';
import { PiCopySimpleLight } from 'react-icons/pi';
import dynamic from 'next/dynamic';
import { userService } from '@/services/user.service';

const columns = [
  { header: 'Email', accessor: 'email' },
  { header: 'Wallet Address', accessor: 'walletAddress' },
];
const TruncateAddressAddress = dynamic(
  () => import('@/components/ui/TruncateAddress'),
  {
    ssr: false,
  },
);
const UserTable = () => {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [copy, setCopy] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    searchQuery: '',
  });

  const queryFilters = {
    search: filters.searchQuery,
    limit,
    page,
  };

  const { data, isLoading } = useQuery({
    queryKey: ['all_users', queryFilters],
    queryFn: () => userService.getAllUsers(queryFilters),
  });

  const allUsers = data?.data?.data?.data;
  const copyToClipboard = (text: any, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopy(id);
      setTimeout(() => {
        setCopy(null);
      }, 1000);
    });
  };
  const TableData = allUsers?.map((user: any) => {
    return {
      walletAddress: (
        <>
          {user?.walletAddress ? (
            <>
              <TruncateAddressAddress address={user?.walletAddress} />
              <button
                onClick={() => copyToClipboard(user?.walletAddress, user?._id)}
                className="ml-2 cursor-pointer text-blue-500"
                title="Copy address"
              >
                {copy === user?._id ? (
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
      email: user?.email || '-',
      referredBy: user?.referredBy?.email || '-',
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
          <h2 className="4xl:text-[26px] mb-2 text-[22px] font-bold text-black lg:text-2xl">
            All Users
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

export default UserTable;

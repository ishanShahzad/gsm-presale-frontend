'use client';
import React from 'react';

const ClaimRequest = () => {
  return (
    <div className="flex h-[60vh] items-center justify-center">
      <h2 className="text-2xl font-semibold text-black">Coming Soon</h2>
    </div>
  );
};

export default ClaimRequest;

// "use client";
// import { useQuery } from "@tanstack/react-query";
// import React, { useState } from "react";
// import Table from "@/components/common/Table";
// import Search from "@/components/ui/Search";
// import dynamic from "next/dynamic";
// import { claimsService } from "@/services/claims.service";
// const TruncateAddressAddress = dynamic(
//   () => import("@/components/ui/TruncateAddress"),
//   {
//     ssr: false,
//   }
// );

// const columns = [
//   { header: "Name", accessor: "name" },
//   { header: "Email", accessor: "email" },
//   { header: "Phone", accessor: "phone" },
//   { header: "Wallet Address", accessor: "walletAddress" },
//   { header: "Region", accessor: "region" },
// ];
// const ClaimRequest = () => {
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [filters, setFilters] = useState({
//     searchQuery: "",
//   });

//   const queryFilters = {
//     email: filters.searchQuery,
//     limit,
//     page,
//   };

//   const { data, isLoading } = useQuery({
//     queryKey: ["claim", queryFilters],
//     queryFn: () => claimsService.getClaims(queryFilters),
//   });

//   const claims = data?.data?.data?.data;

//   const TableData = claims?.map((claim: any) => {
//     return {
//       name: claim?.name,
//       email: claim?.email,
//       phone: claim?.phone,
//       // walletAddress: claim?.wallet,
//       walletAddress: (
//         <>
//           {claim?.wallet ? (
//             <TruncateAddressAddress address={claim?.wallet} />
//           ) : (
//             "-"
//           )}
//         </>
//       ),
//       region: claim?.locale || "--",
//     };
//   });

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFilters({ ...filters, searchQuery: e.target.value });
//   };

//   const handlePageChange = (page: number) => {
//     setPage(page);
//   };
//   const initialPage = data?.data?.data?.page || 1;
//   const totalPages = data?.data?.data?.totalPages || 0;

//   return (
//     <>
//       <div>
//         <div className="flex justify-between gap-4">
//           <h2 className="4xl:text-[26px] mb-2 text-[22px] font-bold text-white lg:text-2xl">
//             Claim Requests
//           </h2>
//           <Search
//             value={filters.searchQuery}
//             onChange={handleInputChange}
//             className="w-full sm:w-[320px]"
//             placeholder="Search by email"
//           />
//         </div>
//         <Table
//           noDataMessage="No Transaction Available"
//           data={TableData || []}
//           columns={columns}
//           lastRowColumnCount={5}
//           loading={isLoading}
//           onPageChange={handlePageChange}
//           initialPage={initialPage}
//           totalPages={totalPages}
//         />
//       </div>
//     </>
//   );
// };

// export default ClaimRequest;

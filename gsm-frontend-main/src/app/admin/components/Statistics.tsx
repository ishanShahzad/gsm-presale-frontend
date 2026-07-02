// "use client";
// import { transactionsService } from "@/services/transaction.service";
// import { userService } from "@/services/user.service";
// import { useQuery } from "@tanstack/react-query";
// import React from "react";

// const Statistics = () => {
//   const { data } = useQuery({
//     queryKey: ["all_usersxsxdecdrc"],
//     queryFn: () => userService.getAllUsers({}),
//   });
//   const { data: transactionsData } = useQuery({
//     queryKey: ["transactions"],
//     queryFn: () => transactionsService.getTransactions({}),
//   });

//   const allUsers = data?.data?.data?.data;
//   const transactionsCount = transactionsData?.data?.data?.data;
//   return (
//     <>
//       <div className="flex">
//         <div className="border border-orange-600">
//           <div>Total Users</div>
//           <div>{allUsers?.length}</div>
//         </div>
//         <div className="border border-orange-600">
//           <div>Total Transactions</div>
//           <div>{transactionsCount?.length}</div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Statistics;

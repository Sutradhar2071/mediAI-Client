// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import Swal from "sweetalert2";

// const fetchRegistrations = async () => {
//   const res = await axios.get("/api/registrations");
//   return res.data;
// };

// const ManageRegisteredCamps = () => {
//   const {
//     data: registrations = [],
//     isLoading,
//     refetch,
//     isError,
//     error,
//   } = useQuery({
//     queryKey: ["registrations"],
//     queryFn: fetchRegistrations,
//   });

//   // ✅ Confirmation Status Update
//   const handleConfirm = async (id) => {
//     try {
//       const res = await axios.patch(`/api/registrations/confirm/${id}`, {
//         status: "Confirmed",
//       });
//       if (res.data.success) {
//         Swal.fire("Confirmed!", "Registration confirmed successfully.", "success");
//         refetch();
//       }
//     } catch (error) {
//       Swal.fire("Error", "Failed to confirm registration.", "error");
//     }
//   };

//   // ✅ Cancel Registration
//   const handleCancel = (id, paymentStatus, confirmStatus) => {
//     if (paymentStatus === "Paid" && confirmStatus === "Confirmed") return;

//     Swal.fire({
//       title: "Are you sure?",
//       text: "Do you want to cancel this registration?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, cancel it!",
//       cancelButtonText: "No, keep it",
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         try {
//           const res = await axios.delete(`/api/registrations/${id}`);
//           if (res.data.success) {
//             Swal.fire("Cancelled!", "Registration cancelled successfully.", "success");
//             refetch();
//           }
//         } catch (error) {
//           Swal.fire("Error", "Failed to cancel registration.", "error");
//         }
//       }
//     });
//   };

//   // ✅ Loading & Error State
//   if (isLoading) return <div className="text-center py-10">Loading...</div>;
//   if (isError) return <div className="text-center text-red-600">Error: {error.message}</div>;

//   return (
//     <div className="overflow-x-auto max-w-7xl mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-4">Manage Registered Camps</h2>
//       <table className="table-auto w-full border border-gray-300">
//         <thead>
//           <tr className="bg-gray-100">
//             <th className="border px-4 py-2">Camp Name</th>
//             <th className="border px-4 py-2">Camp Fees</th>
//             <th className="border px-4 py-2">Participant Name</th>
//             <th className="border px-4 py-2">Payment Status</th>
//             <th className="border px-4 py-2">Confirmation Status</th>
//             <th className="border px-4 py-2">Cancel Registration</th>
//           </tr>
//         </thead>
//         <tbody>
//           {registrations.length === 0 ? (
//             <tr>
//               <td colSpan="6" className="text-center py-4">
//                 No registrations found.
//               </td>
//             </tr>
//           ) : (
//             registrations.map((reg) => (
//               <tr key={reg._id} className="text-center">
//                 <td className="border px-4 py-2">{reg.campName}</td>
//                 <td className="border px-4 py-2">{reg.campFees} ৳</td>
//                 <td className="border px-4 py-2">{reg.participantName}</td>
//                 <td className="border px-4 py-2">
//                   {reg.paymentStatus === "Paid" ? (
//                     <span className="text-green-600 font-semibold">Paid</span>
//                   ) : (
//                     <span className="text-red-600 font-semibold">Unpaid</span>
//                   )}
//                 </td>
//                 <td className="border px-4 py-2">
//                   {reg.confirmationStatus === "Pending" ? (
//                     <button
//                       className="btn btn-sm btn-warning"
//                       onClick={() => handleConfirm(reg._id)}
//                     >
//                       Pending
//                     </button>
//                   ) : (
//                     <span className="text-green-600 font-semibold">Confirmed</span>
//                   )}
//                 </td>
//                 <td className="border px-4 py-2">
//                   <button
//                     className="btn btn-sm btn-error"
//                     onClick={() =>
//                       handleCancel(reg._id, reg.paymentStatus, reg.confirmationStatus)
//                     }
//                     disabled={
//                       reg.paymentStatus === "Paid" && reg.confirmationStatus === "Confirmed"
//                     }
//                     title={
//                       reg.paymentStatus === "Paid" && reg.confirmationStatus === "Confirmed"
//                         ? "Cannot cancel after payment confirmed"
//                         : ""
//                     }
//                   >
//                     Cancel
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ManageRegisteredCamps;



import React from 'react';

const ManageRegisteredCamps = () => {
    return (
        <div>
            this is registered
        </div>
    );
};

export default ManageRegisteredCamps;
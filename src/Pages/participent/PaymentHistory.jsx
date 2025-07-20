import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Loader from "../Loader";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const PaymentHistory = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { data: payments = [], isLoading, error } = useQuery({
    queryKey: ["payment-history", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/payments?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  // Pagination logic
  const totalPages = Math.ceil(payments.length / itemsPerPage);
  const paginatedPayments = payments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  if (isLoading) return <Loader />;
  if (error)
    return (
      <div className="alert alert-error max-w-md mx-auto mt-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="stroke-current shrink-0 h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>Failed to load payment history. Please try again.</span>
      </div>
    );

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-6 text-center">Payment History</h2>

      {payments.length === 0 ? (
        <div className="alert alert-info max-w-md mx-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="stroke-current shrink-0 h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <span>No payment records found.</span>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="table w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-center">SL</th>
                  <th>Camp Name</th>
                  <th className="text-right">Amount (৳)</th>
                  <th className="text-center">Status</th>
                  <th className="text-center">Confirmation</th>
                  <th>Transaction ID</th>
                </tr>
              </thead>
              <tbody>
                {paginatedPayments.map((payment, index) => (
                  <tr key={payment._id} className="hover:bg-gray-50">
                    <td className="text-center">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </td>
                    <td>{payment.campName || "N/A"}</td>
                    <td className="text-right font-medium">
                      {payment.amount.toFixed(2)}
                    </td>
                    <td className="text-center">
                      <span
                        className={`badge ${
                          payment.status === "succeeded"
                            ? "badge-success"
                            : "badge-error"
                        }`}
                      >
                        {payment.status === "succeeded" ? "Paid" : "Unpaid"}
                      </span>
                    </td>
                    <td className="text-center">
                      <span
                        className={`badge ${
                          payment.paymentConfirmed
                            ? "badge-success"
                            : "badge-warning"
                        }`}
                      >
                        {payment.paymentConfirmed ? "Confirmed" : "Pending"}
                      </span>
                    </td>
                    <td>
                      <code className="text-xs">{payment.transactionId || "N/A"}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center mt-6">
            <div className="join">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="join-item btn btn-sm"
              >
                <FaChevronLeft />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`join-item btn btn-sm ${
                      currentPage === pageNum ? "btn-active" : ""
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              )}
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="join-item btn btn-sm"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>

          <div className="text-center mt-2 text-sm text-gray-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, payments.length)} of{" "}
            {payments.length} records
          </div>
        </>
      )}
    </div>
  );
};

export default PaymentHistory;
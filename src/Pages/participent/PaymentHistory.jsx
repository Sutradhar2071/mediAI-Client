import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Loader from "../Loader";
import { FaChevronLeft, FaChevronRight, FaSearch } from "react-icons/fa";
import useDocumentTitle from "../../hooks/useDocumentTitle";

const PaymentHistory = () => {
  useDocumentTitle("MediAI- Payment History")
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 10;

  const { data: payments = [], isLoading, error } = useQuery({
    queryKey: ["payment-history", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/payments?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  // Filter payments based on search term
  const filteredPayments = useMemo(() => {
    if (!searchTerm) return payments;
    
    const term = searchTerm.toLowerCase();
    return payments.filter(payment => 
      payment.campName?.toLowerCase().includes(term) ||
      payment.transactionId?.toLowerCase().includes(term) ||
      payment.amount.toString().includes(term) ||
      payment.status?.toLowerCase().includes(term)
    );
  }, [payments, searchTerm]);

  // Pagination logic for filtered results
  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  // Reset to first page when search term changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-semibold">Payment History</h2>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by camp, transaction, amount..."
              className="input input-bordered w-full max-w-xs pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          <div className="text-sm text-gray-500">
            Showing {filteredPayments.length} of {payments.length} records
          </div>
        </div>
      </div>

      {filteredPayments.length === 0 ? (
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
          <span>
            {searchTerm 
              ? "No matching payments found for your search."
              : "No payment records found."}
          </span>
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
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {paginatedPayments.map((payment, index) => (
                  <tr key={payment._id} className="hover:bg-gray-50">
                    <td className="text-center">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </td>
                    <td>
                      <div className="font-medium">{payment.campName || "N/A"}</div>
                      {payment.date && (
                        <div className="text-xs text-gray-500">
                          {new Date(payment.date).toLocaleDateString()}
                        </div>
                      )}
                    </td>
                    <td className="text-right font-medium">
                      ৳{payment.amount.toFixed(2)}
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
                    <td>
                      {payment.date && (
                        <div className="text-xs">
                          {new Date(payment.date).toLocaleDateString()}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-4">
            <div className="text-sm text-gray-500">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredPayments.length)} of{" "}
              {filteredPayments.length} records
            </div>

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
        </>
      )}
    </div>
  );
};

export default PaymentHistory;
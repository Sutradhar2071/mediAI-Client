import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Loader from "../Loader";

const PaymentHistory = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const { data: payments = [], isLoading, error } = useQuery({
    queryKey: ["payment-history", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/payments?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  if (isLoading) return <Loader />;
  if (error)
    return (
      <p className="text-red-500 text-center mt-4">
        Failed to load payment history.
      </p>
    );

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Payment History</h2>

      {payments.length === 0 ? (
        <p>No payment records found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full text-center min-w-[600px]">
            <thead className="bg-base-200">
              <tr>
                <th>#</th>
                <th>Camp Name</th>
                <th>Fees (৳)</th>
                <th>Payment Status</th>
                <th>Confirmation Status</th>
                <th>Transaction ID</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment._id}>
                  <td>{index + 1}</td>
                  <td>{payment.campName || "N/A"}</td>
                  <td>{payment.amount}</td>
                  <td>
                    {payment.status === "succeeded" ? (
                      <span className="text-green-600 font-semibold">Paid</span>
                    ) : (
                      <span className="text-red-600 font-semibold">Unpaid</span>
                    )}
                  </td>
                  <td>
                    <span
                      className={`${
                        payment.status === "succeeded" || payment.paymentConfirmed
                          ? "text-green-600 font-semibold"
                          : "text-yellow-500"
                      }`}
                    >
                      {payment.status === "succeeded" || payment.paymentConfirmed
                        ? "Confirmed"
                        : "Pending"}
                    </span>
                  </td>
                  <td>
                    <code>{payment.transactionId || "N/A"}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;

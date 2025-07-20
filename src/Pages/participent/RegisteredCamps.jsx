import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import Loader from "../Loader";

const RegisteredCamps = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const {
    data: registrations = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["participant-registrations", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/participants?email=${user.email}`);
      return res.data;
    },
  });

  const handleCancel = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to cancel this registration!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.delete(`/api/participants/${id}`);
        Swal.fire("Cancelled!", "Registration has been cancelled.", "success");
        refetch();
      } catch (error) {
        console.log(error);
        Swal.fire("Error!", "Something went wrong!", "error");
      }
    }
  };

  if (isLoading) return <Loader />;

  // Pagination Logic
  const totalItems = registrations.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Slice registrations for current page
  const paginatedRegistrations = registrations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Pagination Buttons Generate
  const paginationButtons = [];
  for (let i = 1; i <= totalPages; i++) {
    paginationButtons.push(
      <button
        key={i}
        onClick={() => setCurrentPage(i)}
        className={`mx-1 px-3 py-1 rounded ${
          i === currentPage
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        {i}
      </button>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">My Registered Camps</h2>

      {registrations.length === 0 ? (
        <p>No camp registered yet.</p>
      ) : (
        <>
          {/* Responsive Table Wrapper */}
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full text-center min-w-[600px]">
              <thead className="bg-base-200">
                <tr>
                  <th>#</th>
                  <th>Camp Name</th>
                  <th>Fees</th>
                  <th>Payment</th>
                  <th>Confirmation</th>
                  <th>Feedback</th>
                  <th>Cancel</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRegistrations.map((camp, index) => (
                  <tr key={camp._id}>
                    <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td>{camp.campName}</td>
                    <td>৳{camp.campFees}</td>
                    <td>
                      {camp.isPaid ? (
                        <span className="text-green-600 font-semibold">Paid</span>
                      ) : (
                        <Link to={`/dashboard/payment/${camp._id}`}>
                          <button className="btn btn-sm btn-primary">Pay</button>
                        </Link>
                      )}
                    </td>
                    <td>
                      {camp.paymentConfirmed ? (
                        <span className="text-green-600">Confirmed</span>
                      ) : (
                        <span className="text-yellow-500">Pending</span>
                      )}
                    </td>
                    <td>
                      {camp.isPaid && camp.paymentConfirmed ? (
                        <Link to={`/dashboard/feedback/${camp._id}`}>
                          <button className="btn btn-sm btn-info">Feedback</button>
                        </Link>
                      ) : (
                        <button className="btn btn-sm btn-disabled" disabled>
                          Feedback
                        </button>
                      )}
                    </td>
                    <td>
                      {!camp.isPaid ? (
                        <button
                          className="btn btn-sm btn-error"
                          onClick={() => handleCancel(camp._id)}
                        >
                          Cancel
                        </button>
                      ) : (
                        <button className="btn btn-sm btn-disabled" disabled>
                          Can't Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="mt-4 flex justify-center">{paginationButtons}</div>
        </>
      )}
    </div>
  );
};

export default RegisteredCamps;

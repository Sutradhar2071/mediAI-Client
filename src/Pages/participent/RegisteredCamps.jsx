import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import Loader from "../Loader";
import {
  FaChevronLeft,
  FaChevronRight,
  FaMoneyBillWave,
  FaCheckCircle,
  FaTimesCircle,
  FaCommentAlt,
} from "react-icons/fa";
import SearchInput from "../../Components/SearchInput";
import useDocumentTitle from "../../hooks/useDocumentTitle";

const RegisteredCamps = () => {
  useDocumentTitle("MediAI- Participant Registered")
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Modal & Feedback state
  const [showModal, setShowModal] = useState(false);
  const [selectedCampId, setSelectedCampId] = useState(null);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState("");

  const {
    data: registrations = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["participant-registrations", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/participants?email=${user.email}`);
      return res.data;
    },
  });

  // Filter registrations based on search term
  const filteredRegistrations = useMemo(() => {
    if (!searchTerm) return registrations;

    const term = searchTerm.toLowerCase();
    return registrations.filter(
      (registration) =>
        registration.campName.toLowerCase().includes(term) ||
        (registration.date &&
          new Date(registration.date).toLocaleDateString().includes(term)) ||
        (registration.professionalName &&
          registration.professionalName.toLowerCase().includes(term))
    );
  }, [registrations, searchTerm]);

  // Cancel registration handler
  const handleCancel = async (id) => {
    const result = await Swal.fire({
      title: "Confirm Cancellation",
      text: "Are you sure you want to cancel this registration?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, cancel it!",
      cancelButtonText: "No, keep it",
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.delete(`/api/participants/${id}`);
        Swal.fire(
          "Cancelled!",
          "Your camp registration has been cancelled.",
          "success"
        );
        refetch();
      } catch (error) {
        Swal.fire(
          "Error!",
          error.response?.data?.message || "Failed to cancel registration",
          "error"
        );
      }
    }
  };

  // Pagination Logic
  const totalItems = filteredRegistrations.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedRegistrations = filteredRegistrations.slice(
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

  // Open feedback modal
  const openFeedbackModal = (campId) => {
    setSelectedCampId(campId);
    setFeedbackRating(5);
    setFeedbackComment("");
    setShowModal(true);
  };

  // Submit feedback handler
  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCampId) return;

    const feedbackData = {
      participantEmail: user.email,
      campId: selectedCampId,
      rating: Number(feedbackRating),
      comment: feedbackComment,
      date: new Date(),
    };

    try {
      await axiosSecure.post("/api/feedback", feedbackData);
      Swal.fire("Thank you!", "Your feedback has been submitted.", "success");
      setShowModal(false);
      setSelectedCampId(null);
    } catch (err) {
      console.log(err)
      Swal.fire("Error", "Failed to submit feedback", "error");
    }
  };

  if (isLoading) return <Loader />;
  if (isError)
    return <div className="alert alert-error">Error: {error.message}</div>;

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800">My Registered Camps</h2>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <SearchInput
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by camp name..."
          />
          <div className="text-sm text-gray-500">
            Showing {filteredRegistrations.length} of {registrations.length} camps
          </div>
        </div>
      </div>

      {filteredRegistrations.length === 0 ? (
        <div className="alert alert-info flex items-center gap-2">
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
              ? "No matching camps found for your search."
              : "You haven't registered for any camps yet."}
          </span>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="table w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-center">#</th>
                  <th>Camp Name</th>
                  <th className="text-right">Fees (৳)</th>
                  <th className="text-center">Payment</th>
                  <th className="text-center">Confirmation</th>
                  <th className="text-center">Feedback</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRegistrations.map((camp, index) => (
                  <tr key={camp._id} className="hover:bg-gray-50">
                    <td className="text-center">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </td>
                    <td>
                      <div className="font-medium">{camp.campName}</div>
                      {camp.date && (
                        <div className="text-xs text-gray-500">
                          {new Date(camp.date).toLocaleDateString()}
                        </div>
                      )}
                      {camp.professionalName && (
                        <div className="text-xs text-gray-500">
                          By: {camp.professionalName}
                        </div>
                      )}
                    </td>
                    <td className="text-right font-medium">৳{camp.campFees}</td>
                    <td className="text-center">
                      {camp.isPaid ? (
                        <span className="badge badge-success gap-1">
                          <FaMoneyBillWave /> Paid
                        </span>
                      ) : (
                        <Link to={`/dashboard/payment/${camp._id}`}>
                          <button className="btn btn-sm btn-primary">Pay Now</button>
                        </Link>
                      )}
                    </td>
                    <td className="text-center">
                      {camp.paymentConfirmed ? (
                        <span className="badge badge-success gap-1">
                          <FaCheckCircle /> Confirmed
                        </span>
                      ) : (
                        <span className="badge badge-warning gap-1">
                          <FaTimesCircle /> Pending
                        </span>
                      )}
                    </td>
                    <td className="text-center">
                      {camp.isPaid && camp.paymentConfirmed ? (
                        <button
                          className="btn btn-sm btn-info gap-1"
                          onClick={() => openFeedbackModal(camp._id)}
                        >
                          <FaCommentAlt /> Feedback
                        </button>
                      ) : (
                        <button className="btn btn-sm btn-disabled gap-1" disabled>
                          <FaCommentAlt /> Feedback
                        </button>
                      )}
                    </td>
                    <td className="text-center">
                      {!camp.isPaid ? (
                        <button
                          className="btn btn-sm btn-error gap-1"
                          onClick={() => handleCancel(camp._id)}
                        >
                          <FaTimesCircle /> Cancel
                        </button>
                      ) : (
                        <button
                          className="btn btn-sm btn-disabled gap-1"
                          disabled
                          title="Cannot cancel after payment"
                        >
                          <FaTimesCircle /> Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-4">
            <div className="text-sm text-gray-500">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
            </div>

            <div className="join">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="join-item btn btn-sm"
              >
                <FaChevronLeft />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`join-item btn btn-sm ${
                    currentPage === pageNum ? "btn-active" : ""
                  }`}
                >
                  {pageNum}
                </button>
              ))}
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

      {/* Feedback Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Submit Feedback</h3>
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">Rating (1-5)</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={feedbackRating}
                  onChange={(e) => setFeedbackRating(e.target.value)}
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Comment</label>
                <textarea
                  rows="3"
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  className="textarea textarea-bordered w-full"
                  placeholder="Write your feedback..."
                  required
                ></textarea>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegisteredCamps;

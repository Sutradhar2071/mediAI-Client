import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  TrashIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import useDocumentTitle from "../../hooks/useDocumentTitle";

dayjs.extend(relativeTime);

// 🔍 Reusable SearchBar component (same file)
const SearchBar = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <div className="mb-4 mt-6">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

const ManageRegisteredCamps = () => {
  useDocumentTitle("MediAI- Manage Registered")
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [selectedCamp, setSelectedCamp] = useState(null);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: camps = [],
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["registeredCamps"],
    queryFn: async () => {
      const response = await axiosSecure.get("/api/participants");
      return response.data.map((camp) => ({
        ...camp,
        key: camp._id,
        formattedDate: dayjs(camp.joinDate).format("MMM D, YYYY h:mm A"),
        relativeDate: dayjs(camp.joinDate).fromNow(),
      }));
    },
    enabled: true,
    staleTime: 1000 * 60 * 5,
  });

  const filteredCamps = camps.filter((camp) => {
    const query = searchQuery.toLowerCase();
    return (
      camp.campName?.toLowerCase().includes(query) ||
      camp.participantName?.toLowerCase().includes(query) ||
      camp.formattedDate?.toLowerCase().includes(query)
    );
  });

  const totalPages = Math.ceil(filteredCamps.length / itemsPerPage);
  const paginatedCamps = filteredCamps.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const showCancelModal = (camp) => {
    setSelectedCamp(camp);
    setIsCancelModalOpen(true);
  };

  const handleCancelConfirm = () => {
    if (!selectedCamp) return;
    cancelRegistration(selectedCamp._id);
  };

  const { mutate: confirmPayment } = useMutation({
    mutationFn: async (campId) => {
      setIsLoading(true);
      return await axiosSecure.patch(`/participants/${campId}/confirm`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["registeredCamps"]);
      alert("Payment confirmed successfully!", "success");
    },
    onError: (error) => {
      alert(
        error.response?.data?.message || "Failed to confirm payment",
        "error"
      );
    },
    onSettled: () => setIsLoading(false),
  });

  const { mutate: cancelRegistration } = useMutation({
    mutationFn: async (campId) => {
      setIsLoading(true);
      return await axiosSecure.delete(`/api/participants/${campId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["registeredCamps"]);
      alert("Registration cancelled successfully!", "success");
      setIsCancelModalOpen(false);
    },
    onError: (error) => {
      alert(
        error.response?.data?.message || "Failed to cancel registration",
        "error"
      );
    },
    onSettled: () => setIsLoading(false),
  });

  const alert = (message, type) => {
    const bgColor =
      type === "error"
        ? "bg-red-100 border-red-400 text-red-700"
        : "bg-green-100 border-green-400 text-green-700";
    const icon =
      type === "error" ? (
        <ExclamationTriangleIcon className="h-5 w-5" />
      ) : (
        <CheckCircleIcon className="h-5 w-5" />
      );

    return (
      <div
        className={`${bgColor} border px-4 py-3 rounded relative mb-4 flex items-center gap-2`}
      >
        {icon}
        <span>{message}</span>
      </div>
    );
  };

  const PaymentStatus = ({ isPaid }) => (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        isPaid ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}
    >
      {isPaid ? (
        <>
          <CheckCircleIcon className="h-3 w-3 mr-1" />
          Paid
        </>
      ) : (
        <>
          <XCircleIcon className="h-3 w-3 mr-1" />
          Unpaid
        </>
      )}
    </span>
  );

  const ConfirmationStatus = ({ isPaid, isConfirmed, campId }) => {
    if (!isPaid) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          <QuestionMarkCircleIcon className="h-3 w-3 mr-1" />
          Waiting for payment
        </span>
      );
    }

    return isConfirmed ? (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
        <CheckCircleIcon className="h-3 w-3 mr-1" />
        Confirmed
      </span>
    ) : (
      <button
        onClick={() => confirmPayment(campId)}
        disabled={isLoading}
        className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-yellow-100 text-yellow-800 hover:bg-yellow-200 disabled:opacity-50"
      >
        <ArrowPathIcon
          className={`h-3 w-3 mr-1 ${isLoading ? "animate-spin" : ""}`}
        />
        Pending
      </button>
    );
  };

  const CancelConfirmationModal = ({
    camp,
    onConfirm,
    onCancel,
    isLoading,
  }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex items-start">
          <ExclamationTriangleIcon className="h-6 w-6 text-yellow-500 mr-3" />
          <div>
            <h3 className="text-lg font-medium text-gray-900">
              Cancel Registration
            </h3>
            <div className="mt-2 text-sm text-gray-500">
              <p>Are you sure you want to cancel this registration?</p>
              <div className="mt-3 space-y-1">
                <p>
                  <strong>Camp:</strong> {camp?.campName}
                </p>
                <p>
                  <strong>Participant:</strong> {camp?.participantName}
                </p>
                <p>
                  <strong>Registered:</strong> {camp?.formattedDate}
                </p>
              </div>
              {camp?.isPaid && (
                <div className="mt-3 flex items-center text-yellow-700">
                  <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
                  <span className="text-xs">
                    Manual refund may be required.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50"
          >
            Go Back
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="px-4 py-2 rounded-md text-sm text-white bg-red-600 hover:bg-red-700 disabled:opacity-50"
          >
            {isLoading ? "Processing..." : "Confirm Cancel"}
          </button>
        </div>
      </div>
    </div>
  );

  if (isError) {
    return (
      <div className="p-4 bg-red-100 text-red-700 rounded-md">
        <h3 className="font-semibold">Failed to load registered camps</h3>
        <p>Please check your connection and try again.</p>
        <button
          onClick={refetch}
          className="mt-2 text-sm underline text-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-xl font-semibold text-gray-900">
            Manage Registered Camps
          </h1>
          <p className="mt-2 text-sm text-gray-700">
            View and manage all camp registrations.
          </p>
        </div>
      </div>

      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search by camp name or participant name..."
      />

      <div className="mt-4 overflow-x-auto shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
        <table className="min-w-full divide-y divide-gray-300 bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-6 py-3 text-sm font-semibold">
                Camp
              </th>
              <th className="text-right px-6 py-3 text-sm font-semibold">
                Fees
              </th>
              <th className="text-left px-6 py-3 text-sm font-semibold">
                Participant
              </th>
              <th className="text-center px-6 py-3 text-sm font-semibold">
                Payment
              </th>
              <th className="text-center px-6 py-3 text-sm font-semibold">
                Status
              </th>
              <th className="text-right px-6 py-3 text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {isFetching ? (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  Loading...
                </td>
              </tr>
            ) : paginatedCamps.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500">
                  No results found.
                </td>
              </tr>
            ) : (
              paginatedCamps.map((camp) => (
                <tr key={camp._id}>
                  <td className="px-6 py-4">{camp.campName}</td>
                  <td className="px-6 py-4">
                    ৳
                    {!isNaN(Number(camp.campFees))
                      ? Number(camp.campFees).toFixed(2)
                      : "N/A"}
                  </td>
                  <td className="px-6 py-4">
                    {camp.participantName}
                    <br />
                    <span className="text-gray-500">
                      {camp.participantEmail}
                    </span>
                  </td>
                  <td className="text-center px-6 py-4">
                    <PaymentStatus isPaid={camp.isPaid} />
                  </td>
                  <td className="text-center px-6 py-4">
                    <ConfirmationStatus
                      isPaid={camp.isPaid}
                      isConfirmed={camp.paymentConfirmed}
                      campId={camp._id}
                    />
                  </td>
                  <td className="text-right px-6 py-4">
                    <button
                      onClick={() => showCancelModal(camp)}
                      disabled={camp.isPaid && camp.paymentConfirmed}
                      className={`inline-flex items-center text-sm ${
                        camp.isPaid && camp.paymentConfirmed
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-red-600 hover:text-red-900"
                      }`}
                    >
                      <TrashIcon className="h-4 w-4 mr-1" /> Cancel
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-center gap-2 my-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          {[...Array(totalPages).keys()].map((page) => (
            <button
              key={page + 1}
              onClick={() => setCurrentPage(page + 1)}
              className={`px-3 py-1 border rounded ${
                currentPage === page + 1 ? "bg-blue-500 text-white" : ""
              }`}
            >
              {page + 1}
            </button>
          ))}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {isCancelModalOpen && (
        <CancelConfirmationModal
          camp={selectedCamp}
          onConfirm={handleCancelConfirm}
          onCancel={() => setIsCancelModalOpen(false)}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default ManageRegisteredCamps;

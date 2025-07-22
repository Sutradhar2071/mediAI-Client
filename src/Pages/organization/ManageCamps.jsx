import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Loader from "../Loader";
import { useState, useMemo } from "react";
import useDocumentTitle from "../../hooks/useDocumentTitle";

// Reusable SearchBar Component
const SearchBar = ({ searchTerm, setSearchTerm, placeholder }) => {
  useDocumentTitle("MediAI- Manage Camp")
  return (
    <div className="mb-6">
      <div className="relative max-w-md mx-auto">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder={placeholder || "Search..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

const ManageCamps = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 10;

  const {
    data: camps = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["my-camps", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/camps/organizer/${user.email}`);
      return res.data;
    },
  });

  // Filter camps based on search term
  const filteredCamps = useMemo(() => {
    if (!searchTerm) return camps;
    const term = searchTerm.toLowerCase();
    return camps.filter(
      (camp) =>
        camp.campName.toLowerCase().includes(term) ||
        camp.location.toLowerCase().includes(term) ||
        camp.healthcareProfessional.toLowerCase().includes(term) ||
        new Date(camp.dateTime).toLocaleString().toLowerCase().includes(term)
    );
  }, [camps, searchTerm]);

  const handleDelete = async (campId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.delete(`/api/camps/${campId}`);
        if (res.data.message === "Camp deleted successfully") {
          Swal.fire("Deleted!", "Camp deleted successfully.", "success");
          refetch();
        }
      } catch (error) {
        console.error("Delete failed:", error);
        Swal.fire("Error", "Failed to delete camp", "error");
      }
    } else {
      Swal.fire("Cancelled", "Your camp is safe :)", "info");
    }
  };

  if (isLoading) return <Loader />;

  // Pagination calculations
  const totalItems = filteredCamps.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedCamps = filteredCamps.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-6">
        📋 Manage Your Camps
      </h2>

      {/* Search Bar */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        placeholder="Search by camp name, location, doctor, or date..."
      />

      {filteredCamps.length === 0 ? (
        <p className="text-center text-gray-500">
          {searchTerm ? "No matching camps found" : "No camps created yet."}
        </p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="table w-full table-zebra">
              <thead>
                <tr className="bg-gray-100">
                  <th>#</th>
                  <th>Camp Name</th>
                  <th>Date & Time</th>
                  <th>Location</th>
                  <th>Doctor</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCamps.map((camp, index) => (
                  <tr key={camp._id}>
                    <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td>{camp.campName}</td>
                    <td>{new Date(camp.dateTime).toLocaleString()}</td>
                    <td>{camp.location}</td>
                    <td>{camp.healthcareProfessional}</td>
                    <td className="space-x-2">
                      <Link
                        to={`/dashboard/update-camp/${camp._id}`}
                        className="btn btn-sm btn-warning"
                      >
                        Update
                      </Link>
                      <button
                        onClick={() => handleDelete(camp._id)}
                        className="btn btn-sm btn-error"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="btn btn-sm btn-outline btn-primary disabled:opacity-50"
              >
                Previous
              </button>
              
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`btn btn-sm ${
                      currentPage === pageNum
                        ? "btn-primary"
                        : "btn-outline btn-primary"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="btn btn-sm btn-outline btn-primary disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ManageCamps;
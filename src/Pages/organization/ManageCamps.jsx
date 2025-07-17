import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Loader from "../Loader";
import { useState } from "react";

const ManageCamps = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const [currentPage, setCurrentPage] = useState(1);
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
  const totalItems = camps.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedCamps = camps.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-6">
        📋 Manage Your Camps
      </h2>

      {camps.length === 0 ? (
        <p className="text-center text-gray-500">No camps created yet.</p>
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
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`btn btn-sm ${
                  currentPage === i + 1
                    ? "btn-primary"
                    : "btn-outline btn-primary"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ManageCamps;

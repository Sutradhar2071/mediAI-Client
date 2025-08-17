import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loader from "../Loader";
import { useState } from "react";
import useDocumentTitle from "../../hooks/useDocumentTitle";

const AvailableCamps = () => {
  useDocumentTitle("MediAI- Available Camps");
  const axiosSecure = useAxiosSecure();

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [gridCols, setGridCols] = useState(3); // 3 or 2 column layout
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const { data: camps = [], isLoading, isError, error } = useQuery({
    queryKey: ["available-camps"],
    queryFn: async () => {
      const res = await axiosSecure.get("/api/camps");
      return res.data;
    },
  });

  if (isLoading) return <Loader />;

  if (isError)
    return (
      <div className="text-center py-20 text-red-500 font-semibold">
        Error: {error.message}
      </div>
    );

  // Filter + Sort
  const filteredCamps = camps
    .filter((camp) =>
      [camp.campName, camp.location, camp.healthcareProfessional]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "most-registered") return b.participantCount - a.participantCount;
      if (sortBy === "fees") return a.campFees - b.campFees;
      if (sortBy === "alphabetical") return a.campName.localeCompare(b.campName);
      return 0;
    });

  // Pagination logic
  const totalPages = Math.ceil(filteredCamps.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentCamps = filteredCamps.slice(startIndex, startIndex + itemsPerPage);

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToPage = (page) => setCurrentPage(page);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6 text-center text-black">
        🩺 Available Medical Camps
      </h2>

      {/* Search and Sort Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name, doctor, location..."
          className="input input-bordered w-full sm:w-1/2"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />

        <div className="flex gap-2">
          <select
            className="select select-bordered"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">Sort By</option>
            <option value="most-registered">Most Registered</option>
            <option value="fees">Camp Fees</option>
            <option value="alphabetical">A-Z Camp Name</option>
          </select>

          <button
            onClick={() => setGridCols(gridCols === 3 ? 2 : 3)}
            className="btn btn-outline"
          >
            {gridCols === 3 ? "🔳 2-Column" : "🔲 3-Column"}
          </button>
        </div>
      </div>

      {/* Camp Cards */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${gridCols} gap-6`}>
        {currentCamps.map((camp) => (
          <div
            key={camp._id}
            className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition duration-300"
          >
            <img
              src={camp.image}
              alt={camp.campName}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 space-y-2 text-gray-800 dark:text-gray-100">
              <h3 className="text-xl font-semibold">{camp.campName}</h3>
              <p>
                <span className="font-medium">📍 Location:</span> {camp.location}
              </p>
              <p>
                <span className="font-medium">👨‍⚕️ Doctor:</span> {camp.healthcareProfessional}
              </p>
              <p>
                <span className="font-medium">🕒 Date & Time:</span>{" "}
                {new Date(camp.dateTime).toLocaleString()}
              </p>
              <p>
                <span className="font-medium">👥 Participants:</span> {camp.participantCount}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {camp.description?.slice(0, 100)}...
              </p>

              <Link
                to={`/camp-details/${camp._id}`}
                className="inline-block mt-3 btn btn-primary btn-sm w-full"
              >
                🔍 View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredCamps.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No camps matched your search or sort criteria.
        </p>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="btn btn-outline btn-sm"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => goToPage(index + 1)}
              className={`btn btn-sm ${
                currentPage === index + 1 ? "btn-primary" : "btn-outline"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="btn btn-outline btn-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AvailableCamps;

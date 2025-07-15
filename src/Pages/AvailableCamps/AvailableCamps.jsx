import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loader from "../Loader";

const AvailableCamps = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: camps = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["available-camps"],
    queryFn: async () => {
      const res = await axiosSecure.get("/api/camps");
      return res.data;
    },
  });

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return (
      <div className="text-center py-20 text-red-500 font-semibold">
        Error: {error.message}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
        🩺 Available Medical Camps
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {camps.map((camp) => (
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
                <span className="font-medium">📍 Location:</span>{" "}
                {camp.location}
              </p>
              <p>
                <span className="font-medium">👨‍⚕️ Doctor:</span>{" "}
                {camp.healthcareProfessional}
              </p>
              <p>
                <span className="font-medium">🕒 Date & Time:</span>{" "}
                {new Date(camp.dateTime).toLocaleString()}
              </p>
              <p>
                <span className="font-medium">👥 Participants:</span>{" "}
                {camp.participantCount}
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
    </div>
  );
};

export default AvailableCamps;

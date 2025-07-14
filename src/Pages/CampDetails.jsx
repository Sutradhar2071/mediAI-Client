import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";
import {
  FaMapMarkerAlt,
  FaUserMd,
  FaUsers,
  FaCalendarAlt,
  FaMoneyBill,
} from "react-icons/fa";

const CampDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();

  const {
    data: camp,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["camp-details", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/camps/${id}`);
      return res.data;
    },
  });

  const handleJoinCamp = () => {
    Swal.fire({
      title: "🎉 Joined!",
      text: "You have successfully joined this camp.",
      icon: "success",
      confirmButtonText: "Awesome!",
    });

    // TODO: Send PUT/POST request to update participants count if needed
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <span className="loading loading-bars loading-lg text-primary"></span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-20 text-red-500 font-medium">
        ❌ Error loading camp: {error.message}
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left - Image */}
        <div>
          <img
            src={camp.image}
            alt={camp.campName}
            className="w-full h-full object-cover max-h-[500px] rounded-t-xl lg:rounded-l-xl lg:rounded-tr-none"
          />
        </div>

        {/* Right - Info */}
        <div className="p-8 flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-5">
              {camp.campName}
            </h2>

            <div className="space-y-3 text-base">
              <p className="flex items-center gap-3">
                <FaMoneyBill className="text-green-600 dark:text-green-400" />
                <span className="font-semibold">Fees:</span> ৳{camp.campFees}
              </p>

              <p className="flex items-center gap-3">
                <FaCalendarAlt className="text-yellow-500 dark:text-yellow-400" />
                <span className="font-semibold">Date & Time:</span>{" "}
                {new Date(camp.dateTime).toLocaleString()}
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-red-600 dark:text-red-400" />
                <span className="font-semibold">Location:</span> {camp.location}
              </p>

              <p className="flex items-center gap-3">
                <FaUserMd className="text-blue-600 dark:text-blue-400" />
                <span className="font-semibold">Doctor:</span>{" "}
                {camp.healthcareProfessional}
              </p>

              <p className="flex items-center gap-3">
                <FaUsers className="text-purple-700 dark:text-purple-400" />
                <span className="font-semibold">Participants:</span>{" "}
                {camp.participantCount}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-2">📝 Description</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {camp.description}
              </p>
            </div>
          </div>

          <button
            onClick={handleJoinCamp}
            className="btn btn-primary w-full mt-6"
            type="button"
          >
            ➕ Join Camp
          </button>
        </div>
      </div>
    </section>
  );
};

export default CampDetails;

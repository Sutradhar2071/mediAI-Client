import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";
import useAuth from "../hooks/useAuth";
import {
  FaMapMarkerAlt,
  FaUserMd,
  FaUsers,
  FaCalendarAlt,
  FaMoneyBill,
} from "react-icons/fa";
import FeedbackForm from "./participent/FeedbackForm";

const CampDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    age: "",
    phone: "",
    gender: "",
    emergencyContact: "",
  });

  const {
    data: camp,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["camp-details", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/camps/${id}`);
      return res.data;
    },
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    const participantData = {
      campId: camp._id,
      campName: camp.campName,
      campFees: camp.campFees,
      location: camp.location,
      doctor: camp.healthcareProfessional,
      participantName: user?.displayName || "N/A",
      participantEmail: user?.email,
      ...formData,
    };

    try {
      await axiosSecure.post("/api/participants", participantData);
      await axiosSecure.patch(`/api/camps/${camp._id}/increase-count`);
      setShowModal(false);
      Swal.fire("Success", "You’ve joined the camp!", "success");
      refetch(); // Update participantCount
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Could not join camp", "error");
    }
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (isLoading) return <div className="text-center py-20">⏳ Loading...</div>;
  if (isError)
    return <div className="text-center text-red-500">❌ {error.message}</div>;

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image */}
        <div>
          <img
            src={camp.image}
            alt={camp.campName}
            className="w-full object-cover max-h-[500px]"
          />
        </div>

        {/* Info */}
        <div className="p-8 space-y-4">
          <h2 className="text-3xl font-bold text-primary">{camp.campName}</h2>
          <p className="flex items-center gap-2">
            <FaMoneyBill /> <b>Fees:</b> ৳{camp.campFees}
          </p>
          <p className="flex items-center gap-2">
            <FaCalendarAlt /> <b>Date & Time:</b>{" "}
            {new Date(camp.dateTime).toLocaleString()}
          </p>
          <p className="flex items-center gap-2">
            <FaMapMarkerAlt /> <b>Location:</b> {camp.location}
          </p>
          <p className="flex items-center gap-2">
            <FaUserMd /> <b>Doctor:</b> {camp.healthcareProfessional}
          </p>
          <p className="flex items-center gap-2">
            <FaUsers /> <b>Participants:</b> {camp.participantCount}
          </p>
          <p className="text-sm">{camp.description}</p>

          <button
            onClick={() => setShowModal(true)}
            className="btn btn-primary w-full"
          >
            ➕ Join Camp
          </button>
        </div>
      </div>

      {camp._id && (
        <div className="mt-10">
          <FeedbackForm campId={camp._id} campName={camp.campName} />
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-lg p-6 relative">
            <h3 className="text-2xl font-bold mb-4">Register for Camp</h3>
            <form onSubmit={handleRegister} className="space-y-4">
              <input
                value={camp.campName}
                readOnly
                className="input input-bordered w-full"
              />
              <input
                value={`৳${camp.campFees}`}
                readOnly
                className="input input-bordered w-full"
              />
              <input
                value={camp.location}
                readOnly
                className="input input-bordered w-full"
              />
              <input
                value={camp.healthcareProfessional}
                readOnly
                className="input input-bordered w-full"
              />
              <input
                value={user?.displayName}
                readOnly
                className="input input-bordered w-full"
              />
              <input
                value={user?.email}
                readOnly
                className="input input-bordered w-full"
              />
              <input
                type="number"
                name="age"
                placeholder="Your Age"
                onChange={handleInputChange}
                className="input input-bordered w-full"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                onChange={handleInputChange}
                className="input input-bordered w-full"
                required
              />
              <select
                name="gender"
                onChange={handleInputChange}
                className="select select-bordered w-full"
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <input
                type="text"
                name="emergencyContact"
                placeholder="Emergency Contact"
                onChange={handleInputChange}
                className="input input-bordered w-full"
                required
              />
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  className="btn btn-ghost"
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
    </section>
  );
};

export default CampDetails;

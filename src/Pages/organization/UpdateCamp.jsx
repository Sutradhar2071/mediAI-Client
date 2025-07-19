import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const UpdateCamp = () => {
  const { campId } = useParams();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  useEffect(() => {
    const fetchCamp = async () => {
      try {
        const res = await axiosSecure.get(`/api/camps/${campId}`);
        reset(res.data);
      } catch (error) {
        console.error("Failed to load camp:", error);
        Swal.fire("Error", "Failed to load camp data", "error");
      }
    };

    fetchCamp();
  }, [campId, axiosSecure, reset]);

  const onSubmit = async (data) => {
    try {
      const res = await axiosSecure.patch(
        `/api/camps/update-camp/${campId}`,
        data
      );

      if (res.data.modifiedCount > 0) {
        Swal.fire("Success", "Camp updated successfully", "success");
        navigate("/dashboard/manage-camps"); 
      } else {
        Swal.fire("Info", "No changes made", "info");
      }
    } catch (error) {
      console.error("Update failed:", error);
      Swal.fire("Error", "Failed to update camp", "error");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Update Camp</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Camp Name</label>
          <input
            {...register("campName", { required: true })}
            type="text"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Image URL</label>
          <input
            {...register("image", { required: true })}
            type="text"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Date & Time</label>
          <input
            {...register("dateTime", { required: true })}
            type="datetime-local"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Location</label>
          <input
            {...register("location", { required: true })}
            type="text"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">
            Healthcare Professional
          </label>
          <input
            {...register("healthcareProfessional", { required: true })}
            type="text"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Camp Fees</label>
          <input
            {...register("campFees", { required: true })}
            type="number"
            min="0"
            className="input input-bordered w-full"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary w-full"
        >
          {isSubmitting ? "Updating..." : "Update Camp"}
        </button>
      </form>
    </div>
  );
};

export default UpdateCamp;

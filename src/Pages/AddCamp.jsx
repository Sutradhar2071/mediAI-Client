import { useForm } from "react-hook-form";
import useAxiosSecure from "../hooks/useAxiosSecure";
import useAuth from "../hooks/useAuth";
import Swal from "sweetalert2";
import useDocumentTitle from "../hooks/useDocumentTitle";

const AddCamp = () => {
  useDocumentTitle("MediAI- Add Camp")
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const onSubmit = async (data) => {
    const campData = {
      campName: data.campName,
      image: data.image,
      campFees: parseFloat(data.campFees),
      dateTime: data.dateTime,
      location: data.location,
      healthcareProfessional: data.healthcareProfessional,
      participantCount: 0,
      description: data.description,
      organizerEmail: user?.email,
    };

    try {
      const res = await axiosSecure.post("/api/camps", campData);
      if (res.data.insertedId) {
        Swal.fire({
          title: "✅ Success!",
          text: "Camp added successfully!",
          icon: "success",
          confirmButtonText: "Great!",
        });
        reset();
      } else {
        Swal.fire({
          title: "🚫 Error!",
          text: "Something went wrong while adding the camp.",
          icon: "error",
          confirmButtonText: "Try Again",
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "❌ Failed!",
        text: "Failed to add the camp. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-base-100 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">📋 Add A New Medical Camp</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {/* Camp Name */}
        <div>
          <label className="font-medium">Camp Name</label>
          <input
            {...register("campName", { required: true })}
            type="text"
            className="input input-bordered w-full"
            placeholder="Enter camp name"
          />
          {errors.campName && (
            <p className="text-red-500 text-sm">Camp name is required</p>
          )}
        </div>

        {/* Image URL */}
        <div>
          <label className="font-medium">Image URL</label>
          <input
            {...register("image", { required: true })}
            type="text"
            className="input input-bordered w-full"
            placeholder="Paste image URL"
          />
          {errors.image && (
            <p className="text-red-500 text-sm">Image URL is required</p>
          )}
        </div>

        {/* Camp Fees */}
        <div>
          <label className="font-medium">Camp Fees</label>
          <input
            {...register("campFees", { required: true })}
            type="number"
            className="input input-bordered w-full"
            placeholder="e.g. 500"
          />
          {errors.campFees && (
            <p className="text-red-500 text-sm">Camp fee is required</p>
          )}
        </div>

        {/* Date & Time */}
        <div>
          <label className="font-medium">Date & Time</label>
          <input
            {...register("dateTime", { required: true })}
            type="datetime-local"
            className="input input-bordered w-full"
          />
          {errors.dateTime && (
            <p className="text-red-500 text-sm">Date and Time required</p>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="font-medium">Location</label>
          <input
            {...register("location", { required: true })}
            type="text"
            className="input input-bordered w-full"
            placeholder="e.g. Dhaka Medical"
          />
          {errors.location && (
            <p className="text-red-500 text-sm">Location is required</p>
          )}
        </div>

        {/* Healthcare Professional */}
        <div>
          <label className="font-medium">Healthcare Professional Name</label>
          <input
            {...register("healthcareProfessional", { required: true })}
            type="text"
            className="input input-bordered w-full"
            placeholder="e.g. Dr. Rahim"
          />
          {errors.healthcareProfessional && (
            <p className="text-red-500 text-sm">Name required</p>
          )}
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="font-medium">Camp Description</label>
          <textarea
            {...register("description", { required: true })}
            className="textarea textarea-bordered w-full"
            rows="4"
            placeholder="Write short description about the camp..."
          ></textarea>
          {errors.description && (
            <p className="text-red-500 text-sm">Description is required</p>
          )}
        </div>

        <div className="md:col-span-2">
          <button type="submit" className="btn btn-primary w-full">
            ➕ Add Camp
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCamp;
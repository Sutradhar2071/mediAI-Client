import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import { updateProfile } from "firebase/auth";
import { auth } from "../../firebase/firebase.init";

const OrganizerProfile = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { register, handleSubmit } = useForm();

  const handleUpdate = async (data) => {
    try {
      // Firebase auth profile update
      await updateProfile(auth.currentUser, {
        displayName: data.name,
        photoURL: data.photo,
      });

      // MongoDB user collection update
      const res = await axiosSecure.patch(`/api/users/${user.email}`, data);

      if (res.data.modifiedCount > 0) {
        Swal.fire("Updated!", "Profile updated successfully", "success");
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to update profile", "error");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">
        🧑‍⚕️ Organizer Profile
      </h2>

      <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
        <div>
          <label className="font-medium">Name</label>
          <input
            {...register("name")}
            defaultValue={user.displayName}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="font-medium">Photo URL</label>
          <input
            {...register("photo")}
            defaultValue={user.photoURL}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="font-medium">Contact</label>
          <input
            {...register("contact")}
            placeholder="Enter phone or email"
            className="input input-bordered w-full"
          />
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default OrganizerProfile;

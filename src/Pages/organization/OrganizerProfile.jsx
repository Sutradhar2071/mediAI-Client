import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { updateProfile } from "firebase/auth";
import { auth } from "../../firebase/firebase.init";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useDocumentTitle from "../../hooks/useDocumentTitle";

const OrganizerProfile = () => {
  useDocumentTitle("MediAI- Organizer Profile")
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();

  // আসল ইউজার ডাটা রাখা হচ্ছে এখানে
  const [originalData, setOriginalData] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axiosSecure.get(`/api/users/${user?.email}`);
        const { _id, ...userData } = res.data || {};

        setOriginalData(userData); // আসল ডাটা ধরে রাখলাম
        reset(userData);
      } catch (error) {
        console.error("Failed to load profile:", error);
        Swal.fire("Error", "Failed to load profile", "error");
      }
    };

    if (user?.email) {
      fetchUser();
    }
  }, [user?.email, axiosSecure, reset]);

  const onSubmit = async (data) => {
    // চেক করো, সাবমিট ডাটা আর আসল ডাটা একই কি না
    if (
      originalData &&
      data.name === originalData.name &&
      data.photo === originalData.photo &&
      data.contact === originalData.contact
    ) {
      Swal.fire("Warning", "No changes detected to update.", "warning");
      return;
    }

    try {
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: data.name,
          photoURL: data.photo,
        });
      }

      const res = await axiosSecure.patch(`/api/users/${user.email}`, data);

      if (res.data.message) {
        Swal.fire("Success", "Profile updated!", "success");
      } else {
        Swal.fire("Info", "No changes made.", "info");
      }
    } catch (error) {
      console.error("Update failed:", error);
      Swal.fire("Error", "Failed to update profile", "error");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Participant Profile
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            {...register("name", { required: true })}
            type="text"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Photo URL</label>
          <input
            {...register("photo", { required: true })}
            type="text"
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Contact</label>
          <input
            {...register("contact", { required: true })}
            type="text"
            className="input input-bordered w-full"
          />
        </div>

        <button className="btn btn-primary w-full" type="submit">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default OrganizerProfile;

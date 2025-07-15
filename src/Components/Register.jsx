import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { updateProfile } from "firebase/auth";
import useAuth from "../hooks/useAuth";
import saveUserToDB from "../utils/saveUserToDB";

const Register = () => {
  const { createUser, signInWithGoogle } = useAuth();
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    createUser(data.email, data.password)
      .then((result) => {
        updateProfile(result.user, {
          displayName: data.name,
          photoURL: data.photo,
        }).then(() => {
          saveUserToDB(result.user);
          Swal.fire("Success", "Account created successfully", "success");
          reset();
          navigate("/");
        });
      })
      .catch((err) => Swal.fire("Error", err.message, "error"));
  };

  const handleGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        saveUserToDB(result.user);
        Swal.fire("Success", "Signed in with Google", "success");
        navigate("/");
      })
      .catch((err) => Swal.fire("Error", err.message, "error"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full p-6 border rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("name")}
            placeholder="Full Name"
            required
            className="input input-bordered w-full"
          />
          <input
            {...register("photo")}
            placeholder="Photo URL"
            required
            className="input input-bordered w-full"
          />
          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            required
            className="input input-bordered w-full"
          />
          <input
            {...register("password")}
            type="password"
            placeholder="Password"
            required
            className="input input-bordered w-full"
          />
          <button type="submit" className="btn btn-primary w-full">
            Register
          </button>
        </form>
        <p className="text-sm mt-3 text-center">
          Already have an account?{" "}
          <Link className="text-blue-500" to="/join">
            Login
          </Link>
        </p>
        <div className="divider">OR</div>
        <button onClick={handleGoogle} className="btn btn-outline w-full">
          Sign In with Google
        </button>
      </div>
    </div>
  );
};

export default Register;

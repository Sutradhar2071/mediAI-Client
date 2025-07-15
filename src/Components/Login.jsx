import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useAuth from "../hooks/useAuth";
import saveUserToDB from "../utils/saveUserToDB";

const Login = () => {
  const { logIn, signInWithGoogle } = useAuth();
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const onSubmit = (data) => {
    logIn(data.email, data.password)
      .then(() => {
        Swal.fire("Welcome Back!", "Login successful", "success");
        navigate(from, { replace: true });
      })
      .catch((err) => Swal.fire("Error", err.message, "error"));
  };

  const handleGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        saveUserToDB(result.user)
        Swal.fire("Success", "Signed in with Google", "success");
        navigate(from, { replace: true });
      })
      .catch((err) => Swal.fire("Error", err.message, "error"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full p-6 border rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input {...register("email")} type="email" placeholder="Email" required className="input input-bordered w-full" />
          <input {...register("password")} type="password" placeholder="Password" required className="input input-bordered w-full" />
          <button type="submit" className="btn btn-primary w-full">Login</button>
        </form>
        <p className="text-sm mt-3 text-center">
          Don't have an account? <Link className="text-blue-500" to="/register">Register</Link>
        </p>
        <div className="divider">OR</div>
        <button onClick={handleGoogle} className="btn btn-outline w-full">Login with Google</button>
      </div>
    </div>
  );
};

export default Login;

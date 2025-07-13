import axios from "axios";
import { useEffect } from "react";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000", // 🔁 তোমার API base URL
//   withCredentials: true, // যদি cookie/token use করো
});

const useAxiosSecure = () => {
  useEffect(() => {
    // Optional: Interceptor logic
    axiosInstance.interceptors.response.use(
      response => response,
      error => {
        console.error("Axios Error:", error);
        return Promise.reject(error);
      }
    );
  }, []);

  return axiosInstance;
};

export default useAxiosSecure;

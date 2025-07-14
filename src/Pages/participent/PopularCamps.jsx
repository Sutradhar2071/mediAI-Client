import { useQuery } from "@tanstack/react-query";
// import useAxiosSecure from "../hooks/useAxiosSecure";
import { useNavigate } from "react-router-dom";
// import Loader from "./Loader";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loader from "../Loader";

const PopularCamps = () => {
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const {
    data: camps = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["popular-camps"],
    queryFn: () =>
      axiosSecure.get("/api/camps/popular").then((res) => res.data),
  });

  if (isLoading) return <Loader />;
  if (isError)
    return <p className="text-red-500">Error loading popular camps.</p>;

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Popular Medical Camps
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {camps.map((camp) => (
          <div
            key={camp._id}
            className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow"
          >
            <img
              src={camp.image}
              alt={camp.campName}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{camp.campName}</h3>
              <p>
                <strong>Fees:</strong> ৳{camp.campFees}
              </p>
              <p>
                <strong>Date & Time:</strong>{" "}
                {new Date(camp.dateTime).toLocaleString()}
              </p>
              <p>
                <strong>Location:</strong> {camp.location}
              </p>
              <p>
                <strong>Healthcare Professional:</strong>{" "}
                {camp.healthcareProfessional}
              </p>
              <p>
                <strong>Participants:</strong> {camp.participantCount}
              </p>
              <button
                onClick={() => navigate(`/camp-details/${camp._id}`)}
                className="mt-3 w-full btn btn-primary"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <button
          onClick={() => navigate("/available-camp")}
          className="btn btn-secondary"
        >
          See All Camps
        </button>
      </div>
    </section>
  );
};

export default PopularCamps;

import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loader from "../Loader";
import { FaStar } from "react-icons/fa";
import { useState } from "react";

const FeedbackList = ({ campId }) => {
  const axiosSecure = useAxiosSecure();
  const [showAll, setShowAll] = useState(false);

  const {
    data: feedbacks = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["camp-feedbacks", campId],
    queryFn: () =>
      axiosSecure.get(`/api/camps/${campId}/feedbacks`).then((res) => res.data),
  });

  if (isLoading) return <Loader />;
  if (isError)
    return <p className="text-red-600 font-semibold">Error loading feedbacks.</p>;

  const visibleFeedbacks = showAll ? feedbacks : feedbacks.slice(0, 2);

  return (
    <div className="max-w-3xl mx-auto mt-6 p-4">
      <h4 className="text-2xl font-semibold mb-4">Feedback & Ratings</h4>

      {feedbacks.length === 0 && (
        <p className="text-gray-500 italic">No feedback yet.</p>
      )}

      {visibleFeedbacks.map((fb) => (
        <div
          key={fb._id}
          className="border border-gray-300 rounded-md p-4 mb-4 shadow-sm hover:shadow-md transition-shadow duration-200"
        >
          {/* Star rating display */}
          <div className="flex items-center mb-2">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`mr-1 ${
                  i < fb.rating ? "text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
            <span className="ml-2 text-sm text-gray-600">
              {fb.rating} out of 5 stars
            </span>
          </div>

          {/* Comment */}
          <p className="mb-2 text-gray-700 italic">
            {fb.comment || "No comment provided."}
          </p>

          {/* Date */}
          <p className="text-xs text-gray-400">
            {new Date(fb.date).toLocaleDateString()}
          </p>
        </div>
      ))}

      {/* Show More / Less Button */}
      {feedbacks.length > 2 && (
        <div className="text-center mt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-blue-600 hover:underline font-semibold"
          >
            {showAll ? "Show Less" : "Show All"}
          </button>
        </div>
      )}
    </div>
  );
};

export default FeedbackList;

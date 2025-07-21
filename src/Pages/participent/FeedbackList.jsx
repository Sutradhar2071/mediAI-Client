import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const FeedbackList = ({ campId }) => {
  const axiosSecure = useAxiosSecure();
  const [showAll, setShowAll] = useState(false);

  const { data: feedbacks = [], isLoading, isError, error } = useQuery({
    queryKey: campId ? ["feedbacks", campId] : ["feedbacks", "all"],
    queryFn: async () => {
      if (campId) {
        const res = await axiosSecure.get(`/api/feedbacks/camp/${campId}`);
        return res.data;
      } else {
        const res = await axiosSecure.get("/api/feedbacks");
        return res.data;
      }
    },
    enabled: true,
  });

  if (isLoading) return <div className="text-center my-10">Loading feedbacks...</div>;
  if (isError) return <div className="text-red-500 text-center my-10">Error: {error.message}</div>;
  if (feedbacks.length === 0) return <div className="text-center text-gray-600">No feedbacks found.</div>;

  // 👉 Sort by recent date first (descending)
  const sortedFeedbacks = [...feedbacks].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const feedbacksToShow = showAll ? sortedFeedbacks : sortedFeedbacks.slice(0, 6);

  return (
    <div className="my-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-10 text-primary">
        ⭐ Ratings & Feedback
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {feedbacksToShow.map((fb) => (
          <div
            key={fb._id}
            className="p-5 border rounded-xl shadow-md bg-white hover:shadow-xl transition duration-300 mx-auto w-full"
          >
            <div className="flex justify-between items-center mb-2">
              <div className="font-semibold text-gray-800 truncate">{fb.participantEmail}</div>
              <div className="text-yellow-500 font-bold text-lg">
                {"⭐".repeat(fb.rating)}
              </div>
            </div>
            <p className="text-gray-700 mb-3">{fb.comment}</p>
            <div className="text-xs text-gray-400 text-right">
              {new Date(fb.date).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {feedbacks.length > 6 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn btn-outline btn-primary"
          >
            {showAll ? "Show Less" : "Show All"}
          </button>
        </div>
      )}
    </div>
  );
};

export default FeedbackList;

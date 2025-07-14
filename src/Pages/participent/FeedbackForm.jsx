import { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const FeedbackForm = ({ campId, campName }) => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      return Swal.fire("Error", "Please login to submit feedback", "error");
    }

    if (!campId) {
      return Swal.fire("Error", "Camp ID missing", "error");
    }

    const feedback = {
      campId,
      participantId: user?.uid || user?.email,
      rating,
      comment,
    };

    try {
      await axiosSecure.post("/api/feedbacks", feedback);
      Swal.fire("Thanks!", "Feedback submitted", "success");
      setRating(5);
      setComment("");
    } catch (err) {
      console.error("Feedback submission error:", err);
      Swal.fire("Error", "Failed to submit feedback", "error");
    }
  };

  return (
    <section className="mt-12 bg-white dark:bg-gray-900 shadow-md rounded-xl p-6 max-w-3xl mx-auto w-full">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        📝 Feedback for {campName}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Rating */}
        <div>
          <label className="block mb-1 font-medium text-gray-700 dark:text-gray-300">
            ⭐ Rating
          </label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="select select-bordered w-full"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} Star{n > 1 && "s"}
              </option>
            ))}
          </select>
        </div>

        {/* Comment */}
        <div>
          <label className="block mb-1 font-medium text-gray-700 dark:text-gray-300">
            💬 Comment
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="textarea textarea-bordered w-full min-h-[120px]"
            placeholder="Write your experience or suggestion..."
            required
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="text-right">
          <button type="submit" className="btn btn-primary">
            ✅ Submit Feedback
          </button>
        </div>
      </form>
    </section>
  );
};

export default FeedbackForm;

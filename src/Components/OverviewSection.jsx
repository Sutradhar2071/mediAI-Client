import { useQuery } from "@tanstack/react-query";
import { FaHospitalAlt, FaUsers, FaUserPlus } from "react-icons/fa";
import useAxiosSecure from "../hooks/useAxiosSecure";
import useDocumentTitle from "../hooks/useDocumentTitle";

const OverviewSection = () => {
  const axiosSecure = useAxiosSecure();
  useDocumentTitle("MediAI- Dashboard Overview");

  const {
    data: stats = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["overview-stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/api/dashboard/overview");
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (isError)
    return <p className="text-center text-red-500">Failed to load overview.</p>;

  const cardData = [
    {
      icon: <FaHospitalAlt className="text-5xl text-blue-500 mb-4" />,
      value: stats.totalCamps || 0,
      label: "Total Camps",
      bg: "from-blue-100 to-blue-200",
    },
    {
      icon: <FaUsers className="text-5xl text-purple-500 mb-4" />,
      value: stats.totalParticipants || 0,
      label: "Total Participants",
      bg: "from-purple-100 to-purple-200",
    },
    {
      icon: <FaUserPlus className="text-5xl text-red-500 mb-4" />,
      value: stats.totalUsers || 0,
      label: "Total Users",
      bg: "from-red-100 to-red-200",
    },
  ];

  return (
    <section className="py-12 px-4 md:px-10 bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <h2 className="text-3xl font-bold text-center mb-10 text-blue-700 dark:text-white">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardData.map((card, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${card.bg} dark:from-gray-800 dark:to-gray-700 shadow-xl rounded-2xl p-6 flex flex-col items-center transition-transform duration-300 hover:scale-105`}
          >
            {card.icon}
            <h3 className="text-3xl font-bold text-gray-800 dark:text-white">
              {card.value}
            </h3>
            <p className="text-md text-gray-600 dark:text-gray-300 mt-1">
              {card.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OverviewSection;

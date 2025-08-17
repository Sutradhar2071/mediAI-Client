// components/StatsSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaHeart, FaChild, FaEye, FaCheckCircle } from "react-icons/fa";

const statsData = [
  {
    id: 1,
    icon: <FaHeart />,
    number: "500+",
    title: "Lives Touched",
    bg: "bg-red-500",
  },
  {
    id: 2,
    icon: <FaChild />,
    number: "1000+",
    title: "Children Vaccinated",
    bg: "bg-green-500",
  },
  {
    id: 3,
    icon: <FaEye />,
    number: "300+",
    title: "Eye Care Patients",
    bg: "bg-blue-500",
  },
  {
    id: 4,
    icon: <FaCheckCircle />,
    number: "50+",
    title: "Successful Camps",
    bg: "bg-purple-500",
  },
];

const ClientSuccessSection = () => {
  return (
    <motion.section
      className="bg-purple-50 mt-10 max-w-10/12 mx-auto rounded-3xl dark:bg-gray-900 py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {statsData.map((stat) => (
            <motion.div
              key={stat.id}
              whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0,0,0,0.2)" }}
              className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl flex flex-col items-center justify-center transition-transform duration-300"
            >
              <div className={`text-white p-4 rounded-full mb-4 ${stat.bg} text-3xl`}>
                {stat.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.number}</h3>
              <p className="text-gray-700 dark:text-gray-300">{stat.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ClientSuccessSection;

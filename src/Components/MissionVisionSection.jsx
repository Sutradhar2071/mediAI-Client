// components/MissionVisionSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaBullseye, FaLightbulb } from "react-icons/fa";

const MissionVisionSection = () => {
  return (
    <motion.section
      className="bg-gray-100 dark:bg-gray-900 max-w-10/12 mx-auto py-16 mt-10 rounded-2xl transition-colors duration-300"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-900 dark:text-white">
          Our Mission & Vision
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0px 20px 40px rgba(0,0,0,0.2)" }}
            className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md flex flex-col items-center text-center transition-transform duration-300"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <FaBullseye className="text-5xl bg-gradient-to-r from-blue-400 to-blue-600 text-transparent bg-clip-text mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Our Mission
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              To provide accessible and high-quality medical camps for all,
              ensuring timely healthcare services, awareness, and education to
              communities in need.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0px 20px 40px rgba(0,0,0,0.2)" }}
            className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md flex flex-col items-center text-center transition-transform duration-300"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <FaLightbulb className="text-5xl bg-gradient-to-r from-green-400 to-green-600 text-transparent bg-clip-text mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Our Vision
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              To create a world where every individual has access to essential
              healthcare services, empowering communities through preventive
              care, education, and sustainable medical initiatives.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default MissionVisionSection;

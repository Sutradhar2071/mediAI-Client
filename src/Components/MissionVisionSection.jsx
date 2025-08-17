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
            whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0,0,0,0.3)" }}
            className="bg-gradient-to-br from-blue-200 to-blue-400 dark:from-blue-700 dark:to-blue-500 p-8 rounded-xl shadow-xl flex flex-col items-center text-center transition-transform duration-300"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <FaBullseye className="text-5xl text-white mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-white">
              Our Mission
            </h3>
            <p className="text-white/90">
              To provide accessible and high-quality medical camps for all,
              ensuring timely healthcare services, awareness, and education to
              communities in need.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0,0,0,0.3)" }}
            className="bg-gradient-to-br from-green-200 to-green-400 dark:from-green-700 dark:to-green-500 p-8 rounded-xl shadow-xl flex flex-col items-center text-center transition-transform duration-300"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <FaLightbulb className="text-5xl text-white mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-white">
              Our Vision
            </h3>
            <p className="text-white/90">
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

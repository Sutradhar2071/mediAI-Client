// components/VIPLoyaltySection.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaGift, FaShieldAlt } from "react-icons/fa";

const VIPLoyaltySection = () => {
  return (
    <motion.section
      className="bg-gray-50 mt-10 max-w-11/12 mx-auto rounded-2xl dark:bg-gray-900 py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-900 dark:text-white">
          VIP Loyalty Program
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* VIP Perks */}
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0, 0, 0, 0.3)" }}
            className="bg-gradient-to-br from-yellow-200 to-yellow-400 dark:from-yellow-600 dark:to-yellow-500 p-8 rounded-xl shadow-xl flex flex-col items-center text-center transition-transform duration-300"
          >
            <FaStar className="text-5xl text-yellow-700 dark:text-yellow-200 mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Exclusive Rewards
            </h3>
            <p className="text-gray-800 dark:text-gray-200">
              Earn points on every participation and redeem them for exciting gifts and experiences.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0, 0, 0, 0.3)" }}
            className="bg-gradient-to-br from-pink-200 to-pink-400 dark:from-pink-600 dark:to-pink-500 p-8 rounded-xl shadow-xl flex flex-col items-center text-center transition-transform duration-300"
          >
            <FaGift className="text-5xl text-pink-700 dark:text-pink-200 mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Special Offers
            </h3>
            <p className="text-gray-800 dark:text-gray-200">
              VIP members enjoy exclusive discounts, early-bird access, and personalized invitations to our events.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0, 0, 0, 0.3)" }}
            className="bg-gradient-to-br from-green-200 to-green-400 dark:from-green-600 dark:to-green-500 p-8 rounded-xl shadow-xl flex flex-col items-center text-center transition-transform duration-300"
          >
            <FaShieldAlt className="text-5xl text-green-700 dark:text-green-200 mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Priority Support
            </h3>
            <p className="text-gray-800 dark:text-gray-200">
              Get priority assistance and 24/7 support for all VIP members to ensure a seamless experience.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default VIPLoyaltySection;

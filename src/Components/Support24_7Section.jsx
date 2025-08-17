// components/Support247Section.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaHeadset, FaEnvelope, FaPhone } from "react-icons/fa";

const Support247Section = () => {
  return (
    <motion.section
      className="bg-gradient-to-r from-blue-500 to-blue-700 max-w-9/12 mx-auto text-white py-12 px-6 rounded-lg shadow-lg mt-12"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 items-center">
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">We’re Here 24/7</h2>
          <p className="text-white/90">
            Our team is always ready to assist you. Reach us via phone, email,
            or live chat anytime.
          </p>
        </div>

        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-3">
            <FaPhone className="text-2xl" />
            <a href="tel:+880 19110416-74" className="hover:underline">
              +880 19110416-74
            </a>
          </div>
          <div className="flex items-center space-x-3">
            <FaEnvelope className="text-2xl" />
            <a href="mailto:support@mcms.org" className="hover:underline">
              support@mediai.org
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <button
            onClick={() => window.open("https://wa.me/8801911041674", "_blank")}
            className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-md hover:bg-gray-200 transition-colors duration-300"
          >
            Live Chat
          </button>
        </div>
      </div>
    </motion.section>
  );
};

export default Support247Section;

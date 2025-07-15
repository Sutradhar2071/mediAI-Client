// src/Components/static/WhyJoinSection.jsx

import { FaUserMd, FaStethoscope, FaShieldAlt, FaUsers } from "react-icons/fa";

const WhyJoinSection = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-700 dark:text-white">
          Why Join Our Medical Camps?
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Our medical camps offer essential healthcare services delivered by
          certified professionals. We aim to provide accessible, affordable, and
          efficient care for everyone.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6">
            <FaUserMd className="text-4xl text-blue-500 mb-4 mx-auto" />
            <h4 className="text-xl text-white font-semibold mb-2">
              Certified Doctors
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Our camps are run by verified healthcare professionals to ensure
              quality and safe treatment.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6">
            <FaStethoscope className="text-4xl text-green-500 mb-4 mx-auto" />
            <h4 className="text-xl text-white font-semibold mb-2">
              Comprehensive Checkups
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Regular health screenings, diagnosis and consultation are included
              for complete care.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6">
            <FaShieldAlt className="text-4xl text-purple-500 mb-4 mx-auto" />
            <h4 className="text-xl text-white font-semibold mb-2">
              Safe & Secure
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Your health and privacy are our top priority. We follow strict
              hygiene and data protection.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6">
            <FaUsers className="text-4xl text-red-500 mb-4 mx-auto" />
            <h4 className="text-xl text-white font-semibold mb-2">
              Community Impact
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              We organize camps in underserved areas to ensure no one is left
              without basic healthcare.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyJoinSection;

// components/StickyContact.jsx
import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaHeadset, FaTimes } from "react-icons/fa";
import Swal from "sweetalert2";

const StickyContact = () => {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setOpen(false);

    Swal.fire({
      title: "✅ Message Sent!",
      text: "Our support team will contact you soon.",
      icon: "success",
      confirmButtonColor: "#2563eb", // Tailwind's blue-600
    });
  };

  return (
    <>
      {/* Fixed Contact Buttons */}
      <div className="fixed right-4 bottom-4 flex flex-col gap-3 z-50">
        {/* WhatsApp */}
        <a
          href="https://wa.me/8801911041674"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition"
          title="WhatsApp Us"
        >
          <FaPhoneAlt />
        </a>

        {/* Email */}
        <a
          href="mailto:sutradharringku@gmail.com"
          className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white shadow-lg hover:bg-blue-600 transition"
          title="Email Support"
        >
          <FaEnvelope />
        </a>

        {/* Live Chat / Contact Form */}
        <button
          onClick={() => setOpen(true)}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-500 text-white shadow-lg hover:bg-purple-600 transition"
          title="Contact Support"
        >
          <FaHeadset />
        </button>
      </div>

      {/* Modal Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg w-11/12 max-w-md p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-700 dark:text-gray-300 hover:text-red-500"
            >
              <FaTimes size={20} />
            </button>

            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Contact Support
            </h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
                  Message
                </label>
                <textarea
                  placeholder="Your Message"
                  className="textarea textarea-bordered w-full"
                  rows={4}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default StickyContact;

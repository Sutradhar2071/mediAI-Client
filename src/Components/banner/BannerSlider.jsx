import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const successStories = [
  {
    id: 1,
    title: "Free Eye Checkup Camp",
    description:
      "Provided free eye screening and distributed glasses to 300+ patients.",
    image: "https://i.ibb.co/GvyXv8bq/images-5.jpg",
  },
  {
    id: 2,
    title: "Covid-19 Vaccination Drive",
    description:
      "Vaccinated over 1000 people in rural areas, helping to control the pandemic.",
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Child Nutrition Awareness",
    description:
      "Organized workshops on child nutrition benefiting over 500 families.",
    image: "https://i.ibb.co/V735XWh/images-4.jpg",
  },
];

const BannerSlider = () => {
  const [[page], setPage] = useState([0, 0]);

  const imageIndex =
    ((page % successStories.length) + successStories.length) %
    successStories.length;

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPage(([prevPage]) => [prevPage + 1, 1]);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Animation variants for slide in/out
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
  };

  const paginate = (newDirection) => {
    setPage(([page]) => [page + newDirection, newDirection]);
  };

  return (
    <div className="relative max-w-4xl mx-auto overflow-hidden rounded-lg shadow-lg">
      <AnimatePresence initial={false}>
        <motion.div
          key={page}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "tween", duration: 0.5 }}
          className="relative flex flex-col md:flex-row items-center bg-white p-6"
        >
          {/* Image */}
          <img
            src={successStories[imageIndex].image}
            alt={successStories[imageIndex].title}
            className="w-full md:w-1/2 rounded-lg object-cover max-h-64"
          />

          {/* Text */}
          <div className="mt-4 md:mt-0 md:ml-6 w-full md:w-1/2">
            <h2 className="text-2xl font-bold text-gray-800">
              {successStories[imageIndex].title}
            </h2>
            <p className="mt-2 text-gray-600">
              {successStories[imageIndex].description}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div
        className="absolute top-1/2 -translate-y-1/2 left-2 cursor-pointer select-none text-gray-700 hover:text-gray-900"
        onClick={() => paginate(-1)}
      >
        &#10094;
      </div>
      <div
        className="absolute top-1/2 -translate-y-1/2 right-2 cursor-pointer select-none text-gray-700 hover:text-gray-900"
        onClick={() => paginate(1)}
      >
        &#10095;
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-4 space-x-2">
        {successStories.map((story, idx) => (
          <button
            key={story.id}
            className={`h-3 w-3 rounded-full ${
              idx === imageIndex ? "bg-blue-600" : "bg-gray-300"
            }`}
            onClick={() => setPage([idx, idx > imageIndex ? 1 : -1])}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;

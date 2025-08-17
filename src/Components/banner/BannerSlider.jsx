import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Success stories data with alt text for accessibility
const successStories = [
  {
    id: 1,
    title: "Free Eye Checkup Camp",
    description:
      "Provided free eye screening and distributed glasses to 300+ patients.",
    image: "https://i.ibb.co/GvyXv8bq/images-5.jpg",
    alt: "Eye checkup camp event",
  },
  {
    id: 2,
    title: "Covid-19 Vaccination Drive",
    description:
      "Vaccinated over 1000 people in rural areas, helping to control the pandemic.",
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
    alt: "Covid-19 vaccination drive",
  },
  {
    id: 3,
    title: "Child Nutrition Awareness",
    description:
      "Organized workshops on child nutrition benefiting over 500 families.",
    image: "https://i.ibb.co/V735XWh/images-4.jpg",
    alt: "Child nutrition workshop",
  },
];

const BannerSlider = () => {
  const [[page, direction], setPage] = useState([0, 0]);
  const imageIndex = Math.abs(page % successStories.length);

  // Auto slide every 6 seconds for better UX
  useEffect(() => {
    const timer = setInterval(() => {
      setPage(([prevPage]) => [prevPage + 1, 1]);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  // Animation variants for smooth transitions
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      zIndex: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
      zIndex: 0,
    }),
  };

  // Memoized pagination handler
  const paginate = useCallback((newDirection) => {
    setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
  }, []);

  // Memoized slide navigation handler
  const goToSlide = useCallback(
    (idx) => {
      setPage([idx, idx > imageIndex ? 1 : -1]);
    },
    [imageIndex]
  );

  return (
    <div className="relative max-w-5xl mx-auto overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-blue-50 to-gray-100">
      {/* Slider Content */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          // exit="exit"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative flex flex-col lg:flex-row items-center p-6 lg:p-8 bg-white/95 backdrop-blur-sm"
        >
          {/* Image Section */}
          <div className="w-full lg:w-1/2">
            <img
              src={successStories[imageIndex].image}
              alt={successStories[imageIndex].alt}
              className="w-full h-64 lg:h-80 object-cover rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>

          {/* Text Section */}
          <div className="w-full lg:w-1/2 mt-6 lg:mt-0 lg:ml-8 flex flex-col justify-center">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
              {successStories[imageIndex].title}
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              {successStories[imageIndex].description}
            </p>
            <button className="mt-6 w-fit px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              Learn More
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={() => paginate(-1)}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 p-3 bg-white/80 rounded-full shadow-md hover:bg-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Previous slide"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 p-3 bg-white/80 rounded-full shadow-md hover:bg-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Next slide"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Pagination Dots */}
      <div className="flex justify-center space-x-3 py-4">
        {successStories.map((story, idx) => (
          <button
            key={story.id}
            onClick={() => goToSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === imageIndex
                ? "bg-blue-600 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
            aria-current={idx === imageIndex ? "true" : "false"}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;
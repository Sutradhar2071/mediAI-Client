import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiOutlineUserCircle } from "react-icons/hi";

/**
 * Responsive Footer component
 * -------------------------------------------------------------
 * - Mobile‑first grid that adapts to md/lg screens.
 * - Accessible links (aria‑labels) & external link security.
 * - Tailwind CSS & DaisyUI classes for dark‑mode readiness.
 */

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-base-200/60 py-10 text-base-content backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 lg:grid-cols-4 lg:px-6">
        {/* Brand */}
        <div>
          <Link
            to="/"
            className="flex items-center gap-2 text-lg font-bold tracking-wide lg:text-xl"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-primary"
            >
              <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
              <path d="M8.5 8.5v.01" />
              <path d="M16 15.5v.01" />
              <path d="M12 12v.01" />
              <path d="M11 17v.01" />
              <path d="M7 14v.01" />
            </svg>
            {/* Hide text on very small screens */}
            <span className="hidden sm:inline">MediAI</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm opacity-80">
            Medical Camp Management System for effective scheduling, volunteer
            coordination, and data insights.
          </p>
          <p className="mt-4 text-sm opacity-70">
            © {year} MediAI. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
          <ul className="space-y-2">
            {[
              { label: "Home", to: "/" },
              { label: "Available Camps", to: "/available-camp" },
              { label: "Join Us", to: "/join" },
              { label: "Contact", to: "/contact" },
            ].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-primary">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li>
              Email:{" "}
              <a
                href="mailto:organizer@example.com"
                className="hover:text-primary"
              >
                organizer@example.com
              </a>
            </li>
            <li>
              Phone:{" "}
              <a href="tel:+8801911041674" className="hover:text-primary">
                +8801911041674
              </a>
            </li>
            <li>123 Medical St, Dhaka, Bangladesh</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
          <div className="flex gap-4 text-2xl">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-blue-600"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition hover:text-gray-900"
            >
              <FaGithub />
            </a>
            <a
              href="https://yourportfolio.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio"
              className="transition hover:text-primary"
            >
              <HiOutlineUserCircle />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

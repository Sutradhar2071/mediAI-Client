import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { ThemeChange } from "../../context/ThemeChange";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Navbar component (updated)
 * -------------------------------------------------------------
 * - Adds SVG logo before “MediAI” text.
 * - Hides brand text on extra‑small screens (mobile portrait).
 * - Fully responsive & accessible.
 */

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const navLinks = (
    <>
      <li>
        <NavLink to="/" onClick={() => setOpen(false)}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/available-camp" onClick={() => setOpen(false)}>
          Available Camps
        </NavLink>
      </li>
    </>
  );

  return (
    <header className="sticky top-0 z-20 w-full bg-base-100 shadow-sm backdrop-blur">
      <nav className="navbar mx-auto max-w-7xl px-4 py-2">
        {/* Left */}
        <div className="navbar-start flex items-center gap-2 lg:gap-4">
          {/* Mobile hamburger */}
          <button
            aria-label="Toggle navigation menu"
            className="btn btn-ghost lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Brand with SVG logo */}
          <Link
            to="/"
            className="btn btn-ghost flex items-center gap-2 text-lg font-bold tracking-wide lg:text-xl"
            onClick={() => setOpen(false)}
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
        </div>

        {/* Center links (desktop) */}
        <ul className="navbar-center hidden space-x-2 lg:flex lg:items-center lg:text-base">
          {navLinks}
        </ul>

        {/* Right actions */}
        <div className="navbar-end flex items-center gap-2">
          <ThemeChange />
          <Link to="/join" className="btn btn-primary btn-sm lg:btn-md">
            Join Us
          </Link>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="menu menu-sm origin-top overflow-hidden bg-base-100 p-4 shadow lg:hidden"
          >
            {navLinks}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

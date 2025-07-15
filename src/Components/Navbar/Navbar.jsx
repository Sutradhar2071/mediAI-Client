import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ThemeChange } from "../../context/ThemeChange";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logOut } = useAuth(); // get user & logout function
  const navigate = useNavigate();

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Handle logout
  const handleLogout = async () => {
    try {
      await logOut();
      Swal.fire(
        "Logged out!",
        "You have been successfully logged out.",
        "success"
      );
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            isActive ? "text-primary font-semibold" : ""
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/available-camp"
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            isActive ? "text-primary font-semibold" : ""
          }
        >
          Available Camps
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/add-camp"
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            isActive ? "text-primary font-semibold" : ""
          }
        >
          Add Camp
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/all-users"
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            isActive ? "text-primary font-semibold" : ""
          }
        >
          All user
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

          {!user ? (
            <Link to="/join" className="btn btn-primary btn-sm lg:btn-md">
              Join Us
            </Link>
          ) : (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full border">
                  <img
                    src={user.photoURL || "/default-avatar.png"}
                    alt="User"
                  />
                </div>
              </label>
              <ul
                tabIndex={0}
                className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52 space-y-1"
              >
                <li>
                  <span className="text-sm font-semibold text-center cursor-default">
                    {user.displayName}
                  </span>
                </li>
                <li>
                  <Link to="/dashboard">Dashboard</Link>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </ul>
            </div>
          )}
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
            {/* For mobile menu user info */}
            {!user ? (
              <li>
                <Link to="/join" onClick={() => setOpen(false)}>
                  Join Us
                </Link>
              </li>
            ) : (
              <>
                <li className="text-sm font-semibold">{user.displayName}</li>
                <li>
                  <Link to="/dashboard" onClick={() => setOpen(false)}>
                    Dashboard
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

import { NavLink } from "react-router-dom";
import useRole from "../hooks/useRole";
import { FaUser, FaUsersCog } from "react-icons/fa";

const Sidebar = ({ setIsOpen }) => {
  const [role, loading] = useRole();

  if (loading) return <p className="p-4">Loading...</p>;

  const handleClose = () => {
    if (setIsOpen) setIsOpen(false);
  };

  // একটা helper ফাংশন active হলে ক্লাস যোগ করার জন্য
  const activeClass =
    "text-blue-600 font-semibold border-l-4 border-blue-600 pl-2";

  const normalClass = "hover:text-blue-600 transition-colors";

  return (
    <aside className="p-6 text-gray-900 bg-gray-50 dark:bg-gray-100 shadow-lg lg:min-h-auto">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <ul className="space-y-4 font-medium">
        <li>
          <NavLink
            to="/"
            onClick={handleClose}
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
            end
          >
            🏠 Home
          </NavLink>
        </li>

        {role === "participant" && (
          <>
            <li>
              <NavLink
                to="/dashboard/registered-camps"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                📋 Analytics
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/participant-profile"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                📋 Participant Profile
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/register"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                📋 Participant register
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/feedback"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                📝 Give Feedback
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/payment-history"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                📝 Give history
              </NavLink>
            </li>
          </>
        )}

        {role === "organizer" && (
          <>
            <li>
              <NavLink
                to="/dashboard/all-users"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                <FaUser className="inline mr-2" />
                All User
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/add-camp"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                ➕ Add Camp
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/my-camps"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                📂 My Organized Camps
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/manage-registrations"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                🛠️ Manage Registrations
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/organizer-profile"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                👤 Organizer Profile
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/manage-camps"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }
              >
                <FaUsersCog className="inline-block mr-2 text-lg" />
                Manage Camp
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;

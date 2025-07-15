import { Navigate, useLocation } from "react-router-dom";
import useRole from "../../hooks/useRole";
import Loader from "../Loader";
// import useRole from "../hooks/useRole";
// import Loader from "../components/Loader"; // Adjust path as needed

const OrganizerRoute = ({ children }) => {
  const [role, isLoading] = useRole();
  const location = useLocation();

  if (isLoading) {
    return <Loader />;
  }

  if (role !== "organizer") {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }

  return children;
};

export default OrganizerRoute;

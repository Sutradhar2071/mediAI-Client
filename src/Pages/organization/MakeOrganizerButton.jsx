// src/components/organization/ToggleRoleButton.jsx

import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
// import useAxiosSecure from "../../hooks/useAxiosSecure";

const MakeOrganizerButton = ({ email, currentRole, refetch }) => {
  const axiosSecure = useAxiosSecure();
  const newRole = currentRole === "organizer" ? "participant" : "organizer";

  const handleToggleRole = async () => {
    try {
      await axiosSecure.patch(`/api/users/role/${email}`, { role: newRole });
      Swal.fire("Success", `User is now a ${newRole}`, "success");
      refetch && refetch();
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Failed to update role", "error");
    }
  };

  return (
    <button
      onClick={handleToggleRole}
      className={`btn btn-sm ${
        newRole === "organizer" ? "btn-success" : "btn-warning"
      }`}
    >
      Make {newRole.charAt(0).toUpperCase() + newRole.slice(1)}
    </button>
  );
};

export default MakeOrganizerButton;

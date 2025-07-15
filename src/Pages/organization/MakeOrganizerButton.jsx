// import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const MakeOrganizerButton = ({ email, refetch }) => {
  const axiosSecure = useAxiosSecure();

  const handleMakeOrganizer = async () => {
    try {
      await axiosSecure.patch(`/api/users/role/${email}`, {
        role: "organizer",
      });
      Swal.fire("Success", "User is now an Organizer", "success");
      refetch && refetch();
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to update role", "error");
    }
  };

  return (
    <button onClick={handleMakeOrganizer} className="btn btn-sm btn-success">
      Make Organizer
    </button>
  );
};

export default MakeOrganizerButton;

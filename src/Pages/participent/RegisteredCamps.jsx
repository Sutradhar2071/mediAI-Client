// RegisteredCamps.jsx
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
// import FeedbackModal from "./FeedbackModal";

const RegisteredCamps = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [registrations, setRegistrations] = useState([]);
  const [selectedCamp, setSelectedCamp] = useState(null);

  useEffect(() => {
    axiosSecure.get(`/api/registrations?email=${user?.email}`).then((res) => {
      setRegistrations(res.data);
    });
  }, [user?.email, axiosSecure]);

  const handleCancel = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to cancel this registration.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/api/registrations/${id}`).then(() => {
          setRegistrations(registrations.filter((reg) => reg._id !== id));
          Swal.fire("Cancelled!", "Your registration has been removed.", "success");
        });
      }
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Registered Camps</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr className="bg-base-200">
              <th>#</th>
              <th>Camp</th>
              <th>Fees</th>
              <th>Participant</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Feedback</th>
              <th>Cancel</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg, index) => (
              <tr key={reg._id}>
                <td>{index + 1}</td>
                <td>{reg.campName}</td>
                <td>${reg.fee}</td>
                <td>{reg.participantName}</td>
                <td>
                  {reg.paid ? (
                    <button className="btn btn-sm btn-success" disabled>Paid</button>
                  ) : (
                    <Link to={`/dashboard/payment/${reg._id}`} className="btn btn-sm btn-warning">
                      Pay
                    </Link>
                  )}
                </td>
                <td>
                  <span className={`badge ${reg.status === 'Confirmed' ? 'badge-success' : 'badge-warning'}`}>{reg.status}</span>
                </td>
                <td>
                  {reg.paid && (
                    <button
                      onClick={() => setSelectedCamp(reg)}
                      className="btn btn-sm btn-info"
                    >
                      Give Feedback
                    </button>
                  )}
                </td>
                <td>
                  <button
                    onClick={() => handleCancel(reg._id)}
                    className="btn btn-sm btn-error"
                    disabled={reg.paid}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedCamp && (
        <FeedbackModal
          camp={selectedCamp}
          onClose={() => setSelectedCamp(null)}
          refetch={() => {
            axiosSecure.get(`/api/registrations?email=${user?.email}`).then((res) => {
              setRegistrations(res.data);
            });
          }}
        />
      )}
    </div>
  );
};

export default RegisteredCamps;

import { useQuery } from "@tanstack/react-query";
import { Table, Button, Input, Select, message, Spin } from "antd";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const ManageRegisteredCamps = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  // Fetch all registered camps for organizer
  const { 
    data: allRegisteredCamps = [], 
    isLoading, 
    isError, 
    error,
    refetch 
  } = useQuery({
    queryKey: ["allRegisteredCamps", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      try {
        const res = await axiosSecure.get(`/api/participants/organizer/${user?.email}`);
        return Array.isArray(res.data) ? res.data : [];
      } catch (err) {
        console.error("Error fetching registered camps:", err);
        throw new Error("Failed to fetch registered camps");
      }
    },
    refetchOnWindowFocus: true,
  });

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 30000);
    return () => clearInterval(interval);
  }, [refetch]);

  // Filter and search functionality
  const filteredData = allRegisteredCamps
    .filter(camp => 
      camp?.campName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      camp?.participantName?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(camp => 
      filterStatus === "all" || 
      (filterStatus === "paid" && camp?.paymentStatus === "paid") ||
      (filterStatus === "unpaid" && camp?.paymentStatus !== "paid")
    );

  // Handle confirmation status change
  const handleConfirmation = (id, currentStatus) => {
    const newStatus = currentStatus === "confirmed" ? "pending" : "confirmed";
    axiosSecure.patch(`api/participants/${id}/confirmation`, { 
      confirmationStatus: newStatus 
    })
    .then(() => {
      message.success(`Confirmation status updated to ${newStatus}`);
      refetch();
    })
    .catch(err => {
      console.error("Confirmation update error:", err);
      message.error("Failed to update confirmation status");
    });
  };

  // Handle cancellation by organizer
  const handleCancel = (id, paymentStatus) => {
    if (paymentStatus === "paid") {
      message.warning("Cannot cancel paid registrations");
      return;
    }

    Swal.fire({
      title: "Are you sure?",
      text: "This will cancel the participant's registration!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, cancel it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`api/participants/${id}`)
          .then(() => {
            Swal.fire("Cancelled!", "The registration has been cancelled.", "success");
            refetch();
          })
          .catch(err => {
            console.error("Cancellation error:", err);
            message.error("Failed to cancel registration");
          });
      }
    });
  };

  // Table columns
  const columns = [
    {
      title: "Camp Name",
      dataIndex: "campName",
      key: "campName",
      sorter: (a, b) => a.campName.localeCompare(b.campName)
    },
    {
      title: "Participant",
      dataIndex: "participantName",
      key: "participantName",
    },
    {
      title: "Email",
      dataIndex: "participantEmail",
      key: "participantEmail",
    },
    {
      title: "Fees",
      dataIndex: "campFees",
      key: "campFees",
      render: (fees) => `$${fees}`
    },
    {
      title: "Payment Status",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      render: (status) => (
        <span className={status === "paid" ? "text-green-500" : "text-red-500"}>
          {status || "unpaid"}
        </span>
      )
    },
    {
      title: "Confirmation",
      dataIndex: "confirmationStatus",
      key: "confirmationStatus",
      render: (status, record) => (
        <Button 
          type={status === "confirmed" ? "primary" : "default"} 
          onClick={() => handleConfirmation(record._id, status)}
        >
          {status === "confirmed" ? "Confirmed" : "Pending"}
        </Button>
      )
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button 
          danger 
          disabled={record.paymentStatus === "paid" && record.confirmationStatus === "confirmed"}
          onClick={() => handleCancel(record._id, record.paymentStatus)}
        >
          Cancel
        </Button>
      )
    }
  ];

  if (isLoading) {
    return <div className="flex justify-center mt-8"><Spin size="large" /></div>;
  }

  if (isError) {
    return <div className="text-red-500 p-4">Error: {error.message}</div>;
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Manage Registered Camps</h2>
      
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <Input
          placeholder="Search by camp or participant name"
          allowClear
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2"
        />
        
        <Select
          defaultValue="all"
          onChange={(value) => setFilterStatus(value)}
          className="w-full md:w-1/4"
          options={[
            { value: "all", label: "All Status" },
            { value: "paid", label: "Paid Only" },
            { value: "unpaid", label: "Unpaid Only" }
          ]}
        />
      </div>

      <Button 
        type="primary" 
        onClick={refetch}
        className="mb-4"
      >
        Refresh List
      </Button>

      <Table 
        columns={columns} 
        dataSource={filteredData} 
        rowKey="_id"
        pagination={{
          current: currentPage,
          pageSize: 10,
          onChange: (page) => setCurrentPage(page),
          showSizeChanger: false
        }}
      />
    </div>
  );
};

export default ManageRegisteredCamps;
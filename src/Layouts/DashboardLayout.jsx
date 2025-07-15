// DashboardLayout.jsx
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useState } from "react";
import { IoMenu } from "react-icons/io5";

const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-50 dark:bg-gray-100">
      {/* Top Bar with Toggle Button for Mobile */}
      <div className="lg:hidden flex items-center justify-between bg-gray-100 p-4 shadow-md">
        <h2 className="text-xl font-bold text-gray-800">Dashboard</h2>
        <button
          className="text-3xl text-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          <IoMenu />
        </button>
      </div>

      {/* Sidebar */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* Main Content */}
      <main className="flex-1 p-6 bg-white min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;

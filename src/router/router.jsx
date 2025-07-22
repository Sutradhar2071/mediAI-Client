import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home/Home";
import AvailableCamps from "../Pages/AvailableCamps/AvailableCamps";
import Login from "../Components/Login";
import Register from "../Components/Register";
import AddCamp from "../Pages/AddCamp";
import NotFound from "../Pages/NotFound";
import CampDetails from "../Pages/CampDetails";
import FeedbackForm from "../Pages/participent/FeedbackForm";
import PrivateRoute from "../Pages/participent/route/PrivateRoute";
import OrganizerRoute from "../Pages/organization/OrganizerRoute";
import Unauthorized from "../Components/Unauthorized";
import DashboardLayout from "../Layouts/DashboardLayout";
import AllUsers from "../Pages/AllUsers";
import OrganizerProfile from "../Pages/organization/OrganizerProfile";
import ManageCamps from "../Pages/organization/ManageCamps";
import UpdateCamp from "../Pages/organization/UpdateCamp";
import ManageRegisteredCamps from "../Pages/organization/ManageRegisteredCamps";
import Analytics from "../Pages/participent/Analytics";
import ParticipantProfile from "../Pages/participent/ParticipantProfile";
import RegisteredCamps from "../Pages/participent/RegisteredCamps";
import Payment from "../Components/payment/Payment";
import PaymentHistory from "../Pages/participent/PaymentHistory";
import OverviewSection from "../Components/OverviewSection";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "available-camp",
        element: <AvailableCamps />,
      },
      {
        path: "join",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "add-camp",
        element: (
          <OrganizerRoute>
            <AddCamp />
          </OrganizerRoute>
        ),
      },
      {
        path: "/camp-details/:id",
        element: (
          <PrivateRoute>
            <CampDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "feedback",
        Component: FeedbackForm,
      },
      {
        path: "*",
        Component: NotFound,
      },
      {
        path: "unauthorized",
        element: <Unauthorized />,
      },
      {
        path: "all-users",
        element: (
          <OrganizerRoute>
            <AllUsers />
          </OrganizerRoute>
        ),
      },
    ],
  },

  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      // ✅ Default Overview Route
      {
        index: true,
        element: <OverviewSection />,
      },

      // PARTICIPANT ROUTES
      {
        path: "participant-profile",
        element: <ParticipantProfile />,
      },
      {
        path: "registered-camps",
        element: <Analytics />,
      },
      {
        path: "register",
        element: <RegisteredCamps />,
      },
      {
        path: "payment/:id",
        element: <Payment />,
      },
      {
        path: "payment-history",
        element: <PaymentHistory />,
      },

      // ORGANIZER ROUTES
      {
        path: "add-camp",
        element: (
          <OrganizerRoute>
            <AddCamp />
          </OrganizerRoute>
        ),
      },
      {
        path: "organizer-profile",
        element: <OrganizerProfile />,
      },
      {
        path: "manage-camps",
        element: <ManageCamps />,
      },
      {
        path: "update-camp/:campId",
        element: (
          <OrganizerRoute>
            <UpdateCamp />
          </OrganizerRoute>
        ),
      },
      {
        path: "all-users",
        element: (
          <OrganizerRoute>
            <AllUsers />
          </OrganizerRoute>
        ),
      },
      {
        path: "manage-registrations",
        element: <ManageRegisteredCamps />,
      },
      {
        path: "feedback/:id",
        element: <FeedbackForm />,
      },
    ],
  },
]);

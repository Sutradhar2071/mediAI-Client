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
        element: <AddCamp></AddCamp>,
      },
      {
        path: "/camp-details/:id",
        element: (
          <PrivateRoute>
            <CampDetails></CampDetails>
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
    ],
  },
]);

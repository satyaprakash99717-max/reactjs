import { createBrowserRouter, Router } from "react-router";
import LandingPage from "./pages/LandingPage";
import Layout from "./pages/Layout";
import Login from "./pages/Login";
import NotFound from"./pages/NotFound";
import Register from "./pages/Register";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Profiles from "./pages/Profiles";
import AppointmentBooking from "./pages/appointmentBooking";

 const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "",
        index: true,
        element: <LandingPage />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "services",
        element: <Services />,
      },
      {
        path: "contact",
        element: <Contact />,
      },{
        path: "profiles",
        element: <Profiles />,
      },{
        path: "appointment-booking",
        element: <AppointmentBooking />,
      },
      {
        path: "not",
        element: <NotFound />,
      },
    ],
  },
]);

export default router
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import "./App.css"
import router from "./Router.jsx";
// import AuthContectWrapper from "./context/AuthContectWrapper.jsx";
import AuthContextWrapper from "./context/AuthContextWrapper.jsx";
import { Provider } from "react-redux";
import { Profile } from "./Redux/Profile.js";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <Provider store={Profile}>
 < AuthContextWrapper>
 <RouterProvider router={router} />
 </AuthContextWrapper>
 </Provider>
     // </StrictMode>
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import routers from "./Router/routers.jsx";
import ContextProvider from "./ContextAPI/ContextProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContextProvider>
      <RouterProvider router={routers} />
    </ContextProvider>
  </StrictMode>,
);

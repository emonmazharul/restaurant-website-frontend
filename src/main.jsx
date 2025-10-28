import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./route";
import { ContextComponent } from "./context/context";
import "./index.css";
import { AdminContextComponent } from "./context/adminContext";
import reportWebVitals from "./reportWebVitals";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AdminContextComponent>
      <ContextComponent>
        <App />
      </ContextComponent>
    </AdminContextComponent>
  </StrictMode>,
);

reportWebVitals(console.log);

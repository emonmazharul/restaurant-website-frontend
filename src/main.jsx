import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./route";
import { ContextComponent } from "./context/context";
import "./index.css";
import { AdminContextComponent } from "./context/adminContext";
import reportWebVitals from "./reportWebVitals";
import { ThemeProvider } from "./my_components/theme/theme_provider";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
   <ThemeProvider>
      <AdminContextComponent>
        <ContextComponent>
          <App />
        </ContextComponent>
      </AdminContextComponent>
   </ThemeProvider>
  </StrictMode>,
);

reportWebVitals(console.log);

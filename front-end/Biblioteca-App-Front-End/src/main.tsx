import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/globalStyles.css";
import "./styles/colors.css"
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

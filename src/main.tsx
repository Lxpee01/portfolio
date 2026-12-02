import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { OverlaysProvider } from "./context/OverlaysContext";
import "./styles/portfolio.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <OverlaysProvider>
      <App />
    </OverlaysProvider>
  </StrictMode>,
);

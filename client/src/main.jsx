import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./components/App";
import { PortfolioContextProvider } from "./context/PortfolioContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PortfolioContextProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PortfolioContextProvider>
  </StrictMode>,
);

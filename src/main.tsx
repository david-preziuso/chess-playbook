import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { openings } from "./data/openings.ts";
import { reportOpeningErrors } from "./lib/line.ts";
import "./index.css";

reportOpeningErrors(openings);

const root = document.getElementById("root");
if (!root) {
  throw new Error("Root element #root is missing.");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

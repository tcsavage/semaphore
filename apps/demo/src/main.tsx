import "@semaphore/tokens/fonts.css";
import "@semaphore/tokens/tokens.css";
import "@semaphore/tokens/typography.css";
import "@semaphore/react/styles.css";
import "./app.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

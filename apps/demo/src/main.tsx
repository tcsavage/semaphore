import "@tcsavage/semaphore-tokens/fonts.css";
import "@tcsavage/semaphore-tokens/tokens.css";
import "@tcsavage/semaphore-tokens/typography.css";
import "@tcsavage/semaphore-react/styles.css";
import "./app.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

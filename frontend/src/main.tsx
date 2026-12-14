import "@fontsource/figtree/400.css";
import "@/assets/styles/main.scss";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

function MokpApp() {
  return (
    <div>
      <p>Hello World!</p>
    </div>
  );
}

function MokpRoot() {
  return (
    <StrictMode>
      <div>
        <MokpApp />
      </div>
    </StrictMode>
  );
}

const root = document.getElementById("mokpbb");

if (!root) {
  throw new Error("The root element is missing.");
}

createRoot(root).render(<MokpRoot />);

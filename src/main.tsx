import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

console.log("🔧 Starting React app...");

try {
  const rootElement = document.getElementById("root");
  if (!rootElement) {
    console.error("❌ Root element not found!");
    throw new Error("Root element not found");
  }
  
  console.log("✅ Root element found, rendering App...");
  createRoot(rootElement).render(<App />);
  console.log("✅ App rendered successfully");
} catch (error) {
  console.error("❌ Failed to start React app:", error);
}

import ReactDOM from "react-dom/client";
import { App } from "./app";

if (process.env.MODE === "development") {
  console.log("🛠️Development mode: enabling hot reload");
  new EventSource("/esbuild").addEventListener("change", () =>
    location.reload()
  );
}

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(<App />);

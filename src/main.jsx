import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans";
import "./styles/tokens.css";
import "./styles/store.css";
import App from "./App.jsx";

createRoot(document.querySelector("#root")).render(<App />);

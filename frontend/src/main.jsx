import { StrictMode } from "react";//stricmode is the react feature use to identify the potentail problem
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
      <BrowserRouter>
   <App />
 </BrowserRouter>
  </StrictMode>
);
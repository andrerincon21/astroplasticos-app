import React from "react";
import ReactDOM from "react-dom/client";

// Importamos App
import App from "./App";

// Creamos root
const root = ReactDOM.createRoot(
  document.getElementById("root")
);

// Renderizamos App
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
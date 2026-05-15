import React from "react";
import ReactDOM from "react-dom/client";
import Dashboard from "./Dashboard";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import App from "./App";

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/document/:id"
          element={<App />}
        />

      </Routes>

    </BrowserRouter>

  </React.StrictMode>
);
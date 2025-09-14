//  react
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
//* css
import "./main.css";
import "./all.min.css";
// ? import component
import App from "./App";
import UserProvider from "./Pages/Website/Contexts/UserContext";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Router>
    <UserProvider>
      <App />
    </UserProvider>
  </Router>
);

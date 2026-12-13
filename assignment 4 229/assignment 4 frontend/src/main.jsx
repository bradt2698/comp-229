/**
 * File: main.jsx
 * Student: Bradley Thomas
 * Course: COMP229 - Web Application Development (Assignment 1)
 * Description: Application entry point that mounts the React Portfolio inside BrowserRouter.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

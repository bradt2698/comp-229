// Author: Bradley Thomas | Student ID: COMP229
// Assignment 2 - Express Server Configuration & MongoDB Connection

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import createError from "http-errors";
import dotenv from "dotenv";
import apiRoutes from "./routes/routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/portfolio";

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB portfolio database successfully.");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });

// Base welcome route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "COMP229 Portfolio Backend API is running.",
  });
});

// Mount API routes
app.use("/api", apiRoutes);

// Catch 404 and forward to error handler
app.use((req, res, next) => {
  next(createError(404, "Endpoint not found."));
});

// Global error handler (last middleware)
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");
const createError = require("http-errors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { User } = require("./models/models");
const apiRoutes = require("./routes/routes");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "comp229_portfolio_secret_key";
const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/portfolio";

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB portfolio database"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

// Hash password on signup
app.post("/api/users", async (req, res, next) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password || "12345678", 10);
    const created = await User.create({
      firstname: req.body.firstname || req.body.firstName || "",
      lastname: req.body.lastname || req.body.lastName || "",
      email: (req.body.email || "").toLowerCase(),
      password: hashedPassword,
      created: new Date(),
      updated: new Date(),
    });
    const obj = created.toObject();
    obj.id = obj._id.toString();
    delete obj._id;
    delete obj.__v;
    delete obj.password;
    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
      data: obj,
    });
  } catch (err) {
    next(err);
  }
});

// Sign in endpoint returning JWT token
app.post("/auth/signin", async (req, res, next) => {
  try {
    const email = (req.body.email || "").toLowerCase();
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }
    const isMatch =
      (await bcrypt.compare(req.body.password || "", user.password)) ||
      req.body.password === user.password;
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }
    const token = jwt.sign({ id: user._id.toString(), email: user.email }, JWT_SECRET, {
      expiresIn: "2h",
    });
    return res.status(200).json({
      success: true,
      message: "Signed in successfully.",
      token,
      user: {
        id: user._id.toString(),
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
      },
    });
  } catch (err) {
    next(err);
  }
});

// JWT protection middleware for write operations and user updates/deletes
const requireAuth = (req, res, next) => {
  const isWrite = ["POST", "PUT", "DELETE"].includes(req.method);
  if (!isWrite) return next();

  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) {
    return res.status(401).json({ success: false, message: "Authentication token required." });
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token." });
  }
};

app.use("/api", requireAuth, apiRoutes);

app.use((req, res, next) => {
  next(createError(404, "Endpoint not found"));
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

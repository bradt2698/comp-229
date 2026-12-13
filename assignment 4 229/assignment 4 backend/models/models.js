const mongoose = require("mongoose");

const referenceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  testimonial: { type: String, required: true, trim: true },
  position: { type: String, trim: true },
  company: { type: String, trim: true },
});

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  completion: { type: Date, required: true },
  description: { type: String, required: true, trim: true },
  image: { type: String, trim: true },
});

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
});

const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true, trim: true },
  lastname: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  created: { type: Date, default: Date.now },
  updated: { type: Date, default: Date.now },
});

const Reference = mongoose.model("Reference", referenceSchema);
const Project = mongoose.model("Project", projectSchema);
const Service = mongoose.model("Service", serviceSchema);
const User = mongoose.model("User", userSchema);

module.exports = {
  Reference,
  Project,
  Service,
  User,
};

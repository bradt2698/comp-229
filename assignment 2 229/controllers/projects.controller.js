const { Project } = require("../models/models");

const formatDoc = (doc) => {
  const obj = doc.toObject();
  obj.id = obj._id.toString();
  delete obj._id;
  delete obj.__v;
  return obj;
};

exports.add = async (req, res, next) => {
  try {
    const created = await Project.create(req.body);
    res.status(201).json({
      success: true,
      message: "Project added successfully.",
      data: formatDoc(created),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const items = await Project.find();
    res.status(200).json({
      success: true,
      message: "Projects list retrieved successfully.",
      data: items.map(formatDoc),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const item = await Project.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Project not found." });
    res.status(200).json({
      success: true,
      message: "Project retrieved successfully.",
      data: formatDoc(item),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Project not found." });
    res.status(200).json({
      success: true,
      message: "Project updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Project not found." });
    res.status(200).json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (err) {
    next(err);
  }
};

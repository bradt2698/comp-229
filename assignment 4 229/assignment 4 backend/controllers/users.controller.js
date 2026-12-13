const { User } = require("../models/models");

const formatDoc = (doc) => {
  const obj = doc.toObject();
  obj.id = obj._id.toString();
  delete obj._id;
  delete obj.__v;
  return obj;
};

exports.add = async (req, res, next) => {
  try {
    const payload = {
      firstname: req.body.firstname || req.body.firstName || "",
      lastname: req.body.lastname || req.body.lastName || "",
      email: req.body.email,
      password: req.body.password,
      created: req.body.created || new Date(),
      updated: req.body.updated || new Date(),
    };
    const created = await User.create(payload);
    res.status(201).json({
      success: true,
      message: "User added successfully.",
      data: formatDoc(created),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const items = await User.find();
    res.status(200).json({
      success: true,
      message: "Users list retrieved successfully.",
      data: items.map(formatDoc),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const item = await User.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "User not found." });
    res.status(200).json({
      success: true,
      message: "User retrieved successfully.",
      data: formatDoc(item),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const updates = { ...req.body, updated: new Date() };
    const updated = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "User not found." });
    res.status(200).json({
      success: true,
      message: "User updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "User not found." });
    res.status(200).json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (err) {
    next(err);
  }
};

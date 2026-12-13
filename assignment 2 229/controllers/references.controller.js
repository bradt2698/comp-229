const { Reference } = require("../models/models");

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
      name: req.body.name || `${req.body.firstname || ""} ${req.body.lastname || ""}`.trim(),
      testimonial: req.body.testimonial || "Great developer to work with.",
      position: req.body.position || "",
      company: req.body.company || "",
    };
    const created = await Reference.create(payload);
    res.status(201).json({
      success: true,
      message: "Reference added successfully.",
      data: formatDoc(created),
    });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const items = await Reference.find();
    res.status(200).json({
      success: true,
      message: "References list retrieved successfully.",
      data: items.map(formatDoc),
    });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const item = await Reference.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Reference not found." });
    res.status(200).json({
      success: true,
      message: "Reference retrieved successfully.",
      data: formatDoc(item),
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (req.body.firstname || req.body.lastname) {
      updates.name = `${req.body.firstname || ""} ${req.body.lastname || ""}`.trim();
    }
    const updated = await Reference.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Reference not found." });
    res.status(200).json({
      success: true,
      message: "Reference updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Reference.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Reference not found." });
    res.status(200).json({
      success: true,
      message: "Reference deleted successfully.",
    });
  } catch (err) {
    next(err);
  }
};

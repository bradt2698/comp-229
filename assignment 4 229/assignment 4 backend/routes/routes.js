const express = require("express");
const router = express.Router();

const referencesCtrl = require("../controllers/references.controller");
const projectsCtrl = require("../controllers/projects.controller");
const servicesCtrl = require("../controllers/services.controller");
const usersCtrl = require("../controllers/users.controller");

// References CRUD endpoints
router.get("/api/references", referencesCtrl.getAll);
router.get("/api/references/:id", referencesCtrl.getById);
router.post("/api/references", referencesCtrl.add);
router.put("/api/references/:id", referencesCtrl.update);
router.delete("/api/references/:id", referencesCtrl.remove);

// Projects CRUD endpoints
router.get("/api/projects", projectsCtrl.getAll);
router.get("/api/projects/:id", projectsCtrl.getById);
router.post("/api/projects", projectsCtrl.add);
router.put("/api/projects/:id", projectsCtrl.update);
router.delete("/api/projects/:id", projectsCtrl.remove);

// Services CRUD endpoints
router.get("/api/services", servicesCtrl.getAll);
router.get("/api/services/:id", servicesCtrl.getById);
router.post("/api/services", servicesCtrl.add);
router.put("/api/services/:id", servicesCtrl.update);
router.delete("/api/services/:id", servicesCtrl.remove);

// Users CRUD endpoints
router.get("/api/users", usersCtrl.getAll);
router.get("/api/users/:id", usersCtrl.getById);
router.post("/api/users", usersCtrl.add);
router.put("/api/users/:id", usersCtrl.update);
router.delete("/api/users/:id", usersCtrl.remove);

module.exports = router;

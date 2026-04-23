const express = require("express");
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  getJobApplications,
  withdrawApplication,
  updateApplicationStatus,
} = require("../controllers/application.controller");
const { protect, authorize } = require("../middleware/auth");

// All routes require authentication
router.use(protect);

router.post("/", authorize("user"), applyForJob);
router.get("/my", authorize("user"), getMyApplications);
router.get("/job/:jobId", authorize("employer", "admin"), getJobApplications);
router.delete("/:id", authorize("user"), withdrawApplication);
router.patch("/:id/status", authorize("employer", "admin"), updateApplicationStatus);

module.exports = router;

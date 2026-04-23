const express = require("express");
const router = express.Router();
const {
  getAllJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getMyListings,
} = require("../controllers/job.controller");
const { protect, authorize } = require("../middleware/auth");

// Public routes
router.get("/", getAllJobs);
router.get("/:id", getJob);

// Protected routes
router.get("/employer/my-listings", protect, authorize("employer", "admin"), getMyListings);
router.post("/", protect, authorize("employer", "admin"), createJob);
router.put("/:id", protect, authorize("employer", "admin"), updateJob);
router.delete("/:id", protect, authorize("employer", "admin"), deleteJob);

module.exports = router;


const express = require("express");
const router = express.Router();

const {
  createReport,
  getMyReports,
  getAllReports,
  updateReportStatus,
  deleteReport,
} = require("../controllers/reportController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// CITIZEN: Submit garbage report
router.post("/", protect, createReport);

// CITIZEN: View own reports
router.get("/my-reports", protect, getMyReports);

// ADMIN: View all reports
router.get("/", protect, adminOnly, getAllReports);

// ADMIN: Update report status
router.put("/:id", protect, adminOnly, updateReportStatus);

// ADMIN: Delete report
router.delete("/:id", protect, adminOnly, deleteReport);

module.exports = router;

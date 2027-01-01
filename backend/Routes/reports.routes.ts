import { Router } from "express";

import {
  getReports,
  getReportById,
  createReport,
  updateReportStatus
} from "../Controllers/reports.controller.js";

const router = Router();

router.get("/", getReports);
router.get("/:id", getReportById);
router.post("/", createReport);
router.patch("/:id/status", updateReportStatus);

export default router;

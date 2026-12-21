
import { Router } from "express";

import {
  getVulnerabilities,
  createVulnerability,
  updateVulnerabilityStatus
} from "../Controllers/vulnerabilities.controller.js";

const router = Router();

router.get("/", getVulnerabilities);
router.post("/", createVulnerability);
router.patch("/:id/status", updateVulnerabilityStatus);

export default router;

import { Router } from "express";
import {
  getSecurityEvents,
  createSecurityEvent,
} from "../Controllers/security-events.controller.js";

const router = Router();

router.get("/", getSecurityEvents);
router.post("/", createSecurityEvent);

export default router;
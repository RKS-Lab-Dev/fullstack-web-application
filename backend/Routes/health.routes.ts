import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "CyberLab API is running",
    service: "CyberLab Backend",
    timestamp: new Date().toISOString()
  });
});

export default router;

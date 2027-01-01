import express from "express";
import cors from "cors";
import helmet from "helmet";

import healthRoutes from "./Routes/health.routes.js";
import dashboardRoutes from "./Routes/dashboard.routes.js";
import securityEventsRoutes from "./Routes/security-events.routes.js";
import vulnerabilitiesRoutes from "./Routes/vulnerabilities.routes.js";
import pentestRoutes from "./Routes/pentest.routes.js";
import reportsRoutes from "./Routes/reports.routes.js";

const app = express();

const frontendUrl = process.env.FRONTEND_URL ?? "http://localhost:5173";

app.use(helmet());

app.use(cors({
  origin: frontendUrl
}));

app.use(express.json({ limit: "10kb" }));

app.get("/", (_req, res) => {
  res.json({
    name: "CyberLab API",
    version: "1.0.0",
    status: "running"
  });
});

app.use("/api/health", healthRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/security-events", securityEventsRoutes);
app.use("/api/vulnerabilities", vulnerabilitiesRoutes);
app.use("/api/pentest", pentestRoutes);
app.use("/api/reports", reportsRoutes);

app.use((_req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found"
  });
});

export default app;

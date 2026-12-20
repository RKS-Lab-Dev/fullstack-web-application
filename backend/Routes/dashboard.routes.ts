import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    status: "success",
    mode: "demo",
    data: {
      metrics: [
        { id: 1, label: "Alertes SOC", value: 24, change: "+8%" },
        { id: 2, label: "Vulnérabilités", value: 12, change: "-3%" },
        { id: 3, label: "Scans effectués", value: 36, change: "+12%" },
        { id: 4, label: "Systèmes surveillés", value: 8, change: "stable" }
      ],
      recentEvents: [
        {
          id: 1,
          type: "warning",
          title: "Activité réseau inhabituelle",
          source: "Demo Firewall",
          time: new Date().toISOString()
        },
        {
          id: 2,
          type: "info",
          title: "Analyse de sécurité terminée",
          source: "Demo Scanner",
          time: new Date().toISOString()
        }
      ]
    }
  });
});

export default router;

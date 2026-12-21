
import type { Request, Response } from "express";
import pool from "../Configuration/database.js";

export async function getSecurityEvents(
  _req: Request,
  res: Response
) {
  try {
    const result = await pool.query(
      `SELECT id, event_type, title, description, source,
              severity, created_at
       FROM security_events
       ORDER BY created_at DESC
       LIMIT 100`
    );

    res.status(200).json({
      status: "success",
      count: result.rowCount,
      data: result.rows,
    });
  } catch (error) {
    console.error("Erreur récupération événements SOC :", error);
    res.status(500).json({
      status: "error",
      message: "Impossible de récupérer les événements de sécurité.",
    });
  }
}

export async function createSecurityEvent(
  req: Request,
  res: Response
) {
  const { event_type, title, description, source, severity } = req.body;

  const allowedSeverities = ["low", "medium", "high", "critical"];

  if (
    typeof event_type !== "string" ||
    !event_type.trim() ||
    typeof title !== "string" ||
    !title.trim() ||
    typeof severity !== "string" ||
    !allowedSeverities.includes(severity)
  ) {
    res.status(400).json({
      status: "error",
      message: "event_type, title et severity sont obligatoires et doivent être valides.",
    });
    return;
  }

  try {
    const result = await pool.query(
      `INSERT INTO security_events
        (event_type, title, description, source, severity)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        event_type.trim(),
        title.trim(),
        typeof description === "string" ? description : null,
        typeof source === "string" ? source : null,
        severity,
      ]
    );

    res.status(201).json({
      status: "success",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Erreur création événement SOC :", error);
    res.status(500).json({
      status: "error",
      message: "Impossible d'enregistrer l'événement.",
    });
  }
}

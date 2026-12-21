
import type { Request, Response } from "express";
import pool from "../Configuration/database.js";

const allowedSeverities = ["low", "medium", "high", "critical"];
const allowedStatuses = ["open", "in_progress", "resolved", "accepted"];

export async function getVulnerabilities(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const result = await pool.query(
      `SELECT
        id,
        title,
        description,
        severity,
        status,
        affected_asset,
        discovered_at,
        cve_id,
        cvss_score,
        remediation
      FROM vulnerabilities
      ORDER BY discovered_at DESC
      LIMIT 200`
    );

    res.json({
      status: "success",
      count: result.rowCount ?? 0,
      data: result.rows
    });
  } catch (error) {
    console.error("Erreur récupération vulnérabilités :", error);
    res.status(500).json({
      status: "error",
      message: "Impossible de récupérer les vulnérabilités."
    });
  }
}

export async function createVulnerability(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      title,
      description,
      severity,
      status,
      affected_asset,
      cve_id,
      cvss_score,
      remediation
    } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.trim().length > 255
    ) {
      res.status(400).json({
        status: "error",
        message: "Un titre valide est obligatoire (255 caractères maximum)."
      });
      return;
    }

    if (!allowedSeverities.includes(severity)) {
      res.status(400).json({
        status: "error",
        message: "Niveau de gravité invalide."
      });
      return;
    }

    if (
      status !== undefined &&
      !allowedStatuses.includes(status)
    ) {
      res.status(400).json({
        status: "error",
        message: "Statut invalide."
      });
      return;
    }

    if (
      cve_id !== undefined &&
      cve_id !== null &&
      (typeof cve_id !== "string" ||
        !/^CVE-\d{4}-\d{4,}$/.test(cve_id))
    ) {
      res.status(400).json({
        status: "error",
        message: "Format CVE invalide."
      });
      return;
    }

    const score =
      cvss_score === undefined || cvss_score === null
        ? null
        : Number(cvss_score);

    if (
      score !== null &&
      (!Number.isFinite(score) || score < 0 || score > 10)
    ) {
      res.status(400).json({
        status: "error",
        message: "Le score CVSS doit être compris entre 0 et 10."
      });
      return;
    }

    const result = await pool.query(
      `INSERT INTO vulnerabilities (
        title,
        description,
        severity,
        status,
        affected_asset,
        cve_id,
        cvss_score,
        remediation
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *`,
      [
        title.trim(),
        description ?? null,
        severity,
        status ?? "open",
        affected_asset ?? null,
        cve_id ?? null,
        score,
        remediation ?? null
      ]
    );

    res.status(201).json({
      status: "success",
      data: result.rows[0]
    });
  } catch (error) {
    console.error("Erreur création vulnérabilité :", error);
    res.status(500).json({
      status: "error",
      message: "Impossible de créer la vulnérabilité."
    });
  }
}

export async function updateVulnerabilityStatus(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    if (!Number.isSafeInteger(id) || id <= 0) {
      res.status(400).json({
        status: "error",
        message: "Identifiant invalide."
      });
      return;
    }

    if (!allowedStatuses.includes(status)) {
      res.status(400).json({
        status: "error",
        message: "Statut invalide."
      });
      return;
    }

    const result = await pool.query(
      `UPDATE vulnerabilities
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        status: "error",
        message: "Vulnérabilité introuvable."
      });
      return;
    }

    res.json({
      status: "success",
      data: result.rows[0]
    });
  } catch (error) {
    console.error("Erreur modification vulnérabilité :", error);
    res.status(500).json({
      status: "error",
      message: "Impossible de modifier le statut."
    });
  }
}

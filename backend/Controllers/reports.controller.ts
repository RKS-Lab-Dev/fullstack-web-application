
import type { Request, Response } from "express";
import pool from "../Configuration/database.js";

const allowedCategories = [
  "SOC",
  "Pentest",
  "Vulnerability Assessment"
];

const allowedSeverities = [
  "Critical",
  "High",
  "Medium",
  "Low"
];

const allowedStatuses = [
  "Draft",
  "In Review",
  "Published"
];

const reportFields = `
  id,
  title,
  reference,
  category,
  severity,
  status,
  TO_CHAR(report_date, 'YYYY-MM-DD') AS date,
  summary,
  methodology,
  observations,
  conclusion,
  recommendations,
  created_at,
  updated_at
`;

export async function getReports(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const result = await pool.query(
      `SELECT ${reportFields}
       FROM reports
       ORDER BY report_date DESC, id DESC
       LIMIT 200`
    );

    res.status(200).json({
      status: "success",
      count: result.rowCount ?? 0,
      data: result.rows
    });
  } catch (error) {
    console.error("Erreur récupération rapports :", error);

    res.status(500).json({
      status: "error",
      message: "Impossible de récupérer les rapports."
    });
  }
}

export async function getReportById(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      res.status(400).json({
        status: "error",
        message: "Identifiant de rapport invalide."
      });
      return;
    }

    const result = await pool.query(
      `SELECT ${reportFields}
       FROM reports
       WHERE id = $1`,
      [id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        status: "error",
        message: "Rapport introuvable."
      });
      return;
    }

    res.status(200).json({
      status: "success",
      data: result.rows[0]
    });
  } catch (error) {
    console.error("Erreur récupération rapport :", error);

    res.status(500).json({
      status: "error",
      message: "Impossible de récupérer le rapport."
    });
  }
}

export async function createReport(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      title,
      reference,
      category,
      severity,
      status,
      date,
      summary,
      methodology,
      observations,
      conclusion,
      recommendations
    } = req.body;

    const requiredTexts = [
      title,
      reference,
      summary,
      methodology,
      conclusion
    ];

    if (
      !requiredTexts.every(
        (value) => typeof value === "string" && value.trim()
      ) ||
      title.trim().length > 255 ||
      reference.trim().length > 50
    ) {
      res.status(400).json({
        status: "error",
        message: "Les champs texte obligatoires sont invalides."
      });
      return;
    }

    if (!allowedCategories.includes(category)) {
      res.status(400).json({
        status: "error",
        message: "Catégorie invalide."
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
      (observations !== undefined &&
        (!Array.isArray(observations) ||
          !observations.every(
            (item) => typeof item === "string"
          ))) ||
      (recommendations !== undefined &&
        (!Array.isArray(recommendations) ||
          !recommendations.every(
            (item) => typeof item === "string"
          )))
    ) {
      res.status(400).json({
        status: "error",
        message: "Observations et recommandations doivent être des listes de textes."
      });
      return;
    }

    const reportDate = date ?? new Date().toISOString().slice(0, 10);

    if (
      typeof reportDate !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(reportDate) ||
      !Number.isFinite(Date.parse(`${reportDate}T00:00:00Z`)) ||
      new Date(`${reportDate}T00:00:00Z`)
        .toISOString()
        .slice(0, 10) !== reportDate
    ) {
      res.status(400).json({
        status: "error",
        message: "Date de rapport invalide. Format attendu : YYYY-MM-DD."
      });
      return;
    }

    const result = await pool.query(
      `INSERT INTO reports (
        title,
        reference,
        category,
        severity,
        status,
        report_date,
        summary,
        methodology,
        observations,
        conclusion,
        recommendations
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING ${reportFields}`,
      [
        title.trim(),
        reference.trim(),
        category,
        severity,
        status ?? "Draft",
        reportDate,
        summary.trim(),
        methodology.trim(),
        observations ?? [],
        conclusion.trim(),
        recommendations ?? []
      ]
    );

    res.status(201).json({
      status: "success",
      data: result.rows[0]
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      res.status(409).json({
        status: "error",
        message: "Cette référence de rapport existe déjà."
      });
      return;
    }

    console.error("Erreur création rapport :", error);

    res.status(500).json({
      status: "error",
      message: "Impossible de créer le rapport."
    });
  }
}

export async function updateReportStatus(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    if (!Number.isSafeInteger(id) || id <= 0) {
      res.status(400).json({
        status: "error",
        message: "Identifiant de rapport invalide."
      });
      return;
    }

    if (
      typeof status !== "string" ||
      !allowedStatuses.includes(status)
    ) {
      res.status(400).json({
        status: "error",
        message: "Statut de rapport invalide."
      });
      return;
    }

    const result = await pool.query(
      `UPDATE reports
       SET status = $1,
           updated_at = NOW()
       WHERE id = $2
       RETURNING ${reportFields}`,
      [status, id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        status: "error",
        message: "Rapport introuvable."
      });
      return;
    }

    res.status(200).json({
      status: "success",
      data: result.rows[0]
    });
  } catch (error) {
    console.error("Erreur modification rapport :", error);

    res.status(500).json({
      status: "error",
      message: "Impossible de modifier le statut du rapport."
    });
  }
}

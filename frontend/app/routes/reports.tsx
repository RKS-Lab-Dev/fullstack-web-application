import { useEffect, useMemo, useState, type FormEvent } from "react";

type ReportStatus = "Draft" | "In Review" | "Published";
type ReportCategory = "SOC" | "Pentest" | "Vulnerability Assessment";

type SecurityReport = {
  id: number;
  title: string;
  reference: string;
  category: ReportCategory;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: ReportStatus;
  date: string;
  summary: string;
  methodology: string;
  observations: string[];
  conclusion: string;
  recommendations: string[];
};

type ReportsResponse = {
  status: string;
  count: number;
  data: SecurityReport[];
  message?: string;
};

const API_URL = "http://localhost:3000/api/reports";

const statusLabels: Record<ReportStatus, string> = {
  Draft: "Brouillon",
  "In Review": "En révision",
  Published: "Publié"
};

const severityLabels = {
  Critical: "Critique",
  High: "Élevée",
  Medium: "Moyenne",
  Low: "Faible"
};

export default function Reports() {
  const [reports, setReports] = useState<SecurityReport[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [selectedReport, setSelectedReport] =
    useState<SecurityReport | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

    const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusError, setStatusError] = useState("");
  const [statusSuccess, setStatusSuccess] = useState("");

  async function handleCreateReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      title: String(formData.get("title") ?? "").trim(),
      reference: String(formData.get("reference") ?? "").trim(),
      category: String(formData.get("category") ?? ""),
      severity: String(formData.get("severity") ?? ""),
      status: String(formData.get("status") ?? "Draft"),
      date: String(formData.get("date") ?? ""),
      summary: String(formData.get("summary") ?? "").trim(),
      methodology: String(formData.get("methodology") ?? "").trim(),
      observations: String(formData.get("observations") ?? "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      conclusion: String(formData.get("conclusion") ?? "").trim(),
      recommendations: String(formData.get("recommendations") ?? "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
    };

    try {
      setSaving(true);
      setFormError("");
      setFormSuccess("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ?? "Impossible de créer le rapport."
        );
      }

      form.reset();
      setFormSuccess("Le rapport a été créé avec succès.");
      setReload((value) => value + 1);

    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setSaving(false);
    }
  }

async function handleUpdateStatus(
  reportId: number,
  newStatus: ReportStatus
) {

   if (
  newStatus === "Published" &&
  !window.confirm(
    "Confirmer la publication de ce rapport ? Cette action rendra son statut Published."
  )
) {
  return;
}

  try {
    setUpdatingStatus(true);
    setStatusError("");
    setStatusSuccess("");

    const response = await fetch(`${API_URL}/${reportId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status: newStatus })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message ?? "Impossible de modifier le statut."
      );
    }

    const updatedReport = result.data as SecurityReport;

    setReports((currentReports) =>
      currentReports.map((report) =>
        report.id === reportId ? updatedReport : report
      )
    );

    setSelectedReport((currentReport) =>
      currentReport?.id === reportId
        ? updatedReport
        : currentReport
    );

    setStatusSuccess("Le statut a été modifié avec succès.");

  } catch (err) {
    setStatusError(
      err instanceof Error
        ? err.message
        : "Une erreur est survenue."
    );
  } finally {
    setUpdatingStatus(false);
  }
}

  useEffect(() => {
    const controller = new AbortController();

    async function loadReports() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          method: "GET",
          signal: controller.signal
        });

        const result = await response.json() as ReportsResponse;

        if (!response.ok) {
          throw new Error(
            result.message ?? "Impossible de charger les rapports."
          );
        }

        setReports(result.data);

      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Une erreur est survenue lors du chargement."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadReports();

    return () => controller.abort();
  }, [reload]);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch =
        report.title.toLowerCase().includes(search.toLowerCase()) ||
        report.reference.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || report.category === category;

      const matchesStatus =
        status === "All" || report.status === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [reports, search, category, status]);

    useEffect(() => {
    if (!selectedReport) {
      return;
    }

    const stillVisible = filteredReports.some(
      (report) => report.id === selectedReport.id
    );

    if (!stillVisible) {
      setSelectedReport(null);
      setStatusError("");
      setStatusSuccess("");
    }
  }, [filteredReports, selectedReport]);

  const published = reports.filter(
    (report) => report.status === "Published"
  ).length;

  const inReview = reports.filter(
    (report) => report.status === "In Review"
  ).length;

  const drafts = reports.filter(
    (report) => report.status === "Draft"
  ).length;

  return (
    <main className="reports-page">
      <header className="reports-header">
        <div>
          <div className="reports-eyebrow">
            SECURITY DOCUMENTATION
          </div>
          <h1>Lab Reports & Security Assessments</h1>
          <p>
            Documentation des analyses, observations et recommandations
            de sécurité.
          </p>
        </div>
      </header>

      <div className="reports-notice" role="note">
        <strong>Mode démonstration :</strong>
        <span>
          Les rapports affichés sont des exemples fictifs.
          Ils ne constituent pas des résultats d'audits réellement exécutés.
        </span>
      </div>

      <section className="reports-stats">
        <article className="reports-stat">
          <span>Total des rapports</span>
          <strong>{reports.length}</strong>
          <small>Rapports enregistrés dans la base de données</small>
        </article>

        <article className="reports-stat">
          <span>Publiés</span>
          <strong className="reports-green">{published}</strong>
          <small>Disponibles pour consultation</small>
        </article>

        <article className="reports-stat">
          <span>En révision</span>
          <strong className="reports-orange">{inReview}</strong>
          <small>En cours de validation</small>
        </article>

        <article className="reports-stat">
          <span>Brouillons</span>
          <strong className="reports-blue">{drafts}</strong>
          <small>Non finalisés</small>
        </article>
      </section>

            <section className="reports-panel">
        <div className="reports-section-heading">
          <div>
            <h2>Créer un nouveau rapport</h2>
            <p>
              Enregistrez une nouvelle analyse dans la base de données.
            </p>
          </div>
        </div>

        <form
          className="reports-create-form"
          onSubmit={handleCreateReport}
        >
          <div className="reports-form-grid">
            <label>
              Titre du rapport *
              <input
                name="title"
                type="text"
                maxLength={255}
                placeholder="Ex. Web Application Security Review"
                required
              />
            </label>

            <label>
              Référence unique *
              <input
                name="reference"
                type="text"
                maxLength={50}
                placeholder="Ex. LAB-PENTEST-005"
                required
              />
            </label>

            <label>
              Catégorie *
              <select name="category" defaultValue="Pentest" required>
                <option value="SOC">SOC</option>
                <option value="Pentest">Pentest</option>
                <option value="Vulnerability Assessment">
                  Vulnerability Assessment
                </option>
              </select>
            </label>

            <label>
              Gravité *
              <select name="severity" defaultValue="Medium" required>
                <option value="Critical">Critique</option>
                <option value="High">Élevée</option>
                <option value="Medium">Moyenne</option>
                <option value="Low">Faible</option>
              </select>
            </label>

            <label>
              Statut initial *
              <select name="status" defaultValue="Draft" required>
                <option value="Draft">Brouillon</option>
                <option value="In Review">En révision</option>
                <option value="Published">Publié</option>
              </select>
            </label>

            <label>
              Date du rapport *
              <input name="date" type="date" required />
            </label>
          </div>

          <label>
            Résumé *
            <textarea
              name="summary"
              rows={3}
              placeholder="Présentez brièvement l'objectif et le périmètre du rapport."
              required
            />
          </label>

          <label>
            Méthodologie *
            <textarea
              name="methodology"
              rows={3}
              placeholder="Décrivez la méthodologie utilisée."
              required
            />
          </label>

          <label>
            Observations
            <textarea
              name="observations"
              rows={4}
              placeholder={"Une observation par ligne.\nEx. Vérifier la validation des entrées.\nEx. Examiner les en-têtes de sécurité."}
            />
          </label>

          <label>
            Conclusion *
            <textarea
              name="conclusion"
              rows={3}
              placeholder="Présentez la conclusion de l'analyse."
              required
            />
          </label>

          <label>
            Recommandations
            <textarea
              name="recommendations"
              rows={4}
              placeholder={"Une recommandation par ligne.\nEx. Renforcer la validation des données.\nEx. Vérifier la configuration TLS."}
            />
          </label>

          {formError && (
            <p role="alert" className="reports-form-error">
              {formError}
            </p>
          )}

          {formSuccess && (
            <p role="status" className="reports-form-success">
              {formSuccess}
            </p>
          )}

          <button
            type="submit"
            className="reports-view-button"
            disabled={saving}
          >
            {saving ? "Enregistrement..." : "Créer le rapport"}
          </button>
        </form>
      </section>

      <section className="reports-panel">
        <div className="reports-section-heading">
          <div>
            <h2>Bibliothèque des rapports</h2>
            <p>
              Consultez les analyses et leurs conclusions.
            </p>
          </div>

          <span className="reports-count">
            {filteredReports.length} résultat(s)
          </span>
        </div>

        <div className="reports-filters">
          <input
            type="search"
            placeholder="Rechercher un rapport ou une référence..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Rechercher un rapport"
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filtrer par catégorie"
          >
            <option value="All">Toutes les catégories</option>
            <option value="SOC">SOC</option>
            <option value="Pentest">Pentest</option>
            <option value="Vulnerability Assessment">
              Vulnerability Assessment
            </option>
          </select>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filtrer par statut"
          >
            <option value="All">Tous les statuts</option>
            <option value="Draft">Brouillon</option>
            <option value="In Review">En révision</option>
            <option value="Published">Publié</option>
          </select>
        </div>

        {loading && (
          <div className="reports-empty">
            Chargement des rapports...
          </div>
        )}

        {!loading && error && (
          <div className="reports-empty" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="reports-view-button"
              onClick={() => setReload((value) => value + 1)}
            >
              Réessayer
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="reports-table-wrapper">
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Rapport</th>
                    <th>Catégorie</th>
                    <th>Gravité</th>
                    <th>Statut</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredReports.map((report) => (
                    <tr key={report.id}>
                      <td>
                        <strong>{report.title}</strong>
                        <small>{report.reference}</small>
                      </td>

                      <td>{report.category}</td>

                      <td>
                        <span
                          className={`reports-severity severity-${report.severity.toLowerCase()}`}
                        >
                          {severityLabels[report.severity]}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`reports-status status-${report.status.toLowerCase().replace(" ", "-")}`}
                        >
                          {statusLabels[report.status]}
                        </span>
                      </td>

                      <td>{report.date}</td>

                      <td>
                        <button
                          className="reports-view-button"
                          type="button"
                          onClick={() => setSelectedReport(report)}
                        >
                          Consulter
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredReports.length === 0 && (
              <div className="reports-empty">
                Aucun rapport ne correspond à ces critères.
              </div>
            )}
          </>
        )}
      </section>

      {selectedReport && (
        <section
          className="reports-panel reports-detail"
          aria-live="polite"
        >
          <div className="reports-section-heading">
            <div>
              <div className="reports-eyebrow">RAPPORT DÉTAILLÉ</div>
              <h2>{selectedReport.title}</h2>
              <p>{selectedReport.reference}</p>
            </div>

            <button
              type="button"
              className="reports-close-button"
              onClick={() => setSelectedReport(null)}
            >
              Fermer
            </button>
          </div>

          <div className="reports-status-editor">
  <label htmlFor="report-status">
    Modifier le statut
  </label>

  <select
    id="report-status"
    value={selectedReport.status}
    disabled={updatingStatus}
    onChange={(event) =>
      handleUpdateStatus(
        selectedReport.id,
        event.target.value as ReportStatus
      )
    }
  >
    <option value="Draft">Brouillon</option>
    <option value="In Review">En révision</option>
    <option value="Published">Publié</option>
  </select>

  {updatingStatus && <p>Modification en cours...</p>}

  {statusError && (
    <p className="reports-form-error" role="alert">
      {statusError}
    </p>
  )}

  {statusSuccess && (
    <p className="reports-form-success" role="status">
      {statusSuccess}
    </p>
  )}
</div>

          <div className="reports-detail-content">
            <h3>Résumé</h3>
            <p>{selectedReport.summary}</p>

            <h3>Méthodologie</h3>
            <p>{selectedReport.methodology}</p>

            <h3>Observations</h3>
            <ul>
              {selectedReport.observations.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Conclusion</h3>
            <p>{selectedReport.conclusion}</p>

            <h3>Recommandations</h3>
            <ul>
              {selectedReport.recommendations.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}

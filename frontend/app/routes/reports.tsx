
import { useMemo, useState } from "react";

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

const reports: SecurityReport[] = [
  {
    id: 1,
    title: "SSH Service Security Assessment",
    reference: "LAB-PENTEST-001",
    category: "Pentest",
    severity: "High",
    status: "Published",
    date: "2026-12-10",
    summary: "Demonstration assessment of SSH service exposure and configuration.",
    methodology: "Review of the documented test scope, service configuration and security observations in an authorized lab environment.",
    observations: [
      "SSH service identified on the demonstration target.",
      "Authentication configuration requires further review.",
      "Access restrictions should be verified."
    ],
    conclusion: "The demonstration assessment identifies configuration points that should be reviewed before deployment.",
    recommendations: [
      "Disable password authentication when key-based authentication is appropriate.",
      "Restrict SSH access to authorized networks.",
      "Monitor authentication attempts and review access logs."
    ]
  },
  {
    id: 2,
    title: "Account Lockout Policy Review",
    reference: "LAB-VULN-002",
    category: "Vulnerability Assessment",
    severity: "Medium",
    status: "In Review",
    date: "2026-12-12",
    summary: "Review of account lockout controls in a fictional environment.",
    methodology: "Documentary review of account security requirements and identification of missing protective controls.",
    observations: [
      "Account lockout requirements need to be documented.",
      "Repeated authentication failures should be monitored."
    ],
    conclusion: "The reviewed scenario highlights the importance of consistent account protection controls.",
    recommendations: [
      "Define an appropriate account lockout policy.",
      "Monitor repeated failed authentication attempts.",
      "Review exceptions and recovery procedures."
    ]
  },
  {
    id: 3,
    title: "Security Event Monitoring Review",
    reference: "LAB-SOC-003",
    category: "SOC",
    severity: "Low",
    status: "Draft",
    date: "2026-12-15",
    summary: "Demonstration review of security event classification and monitoring.",
    methodology: "Review of sample security events and their severity classification.",
    observations: [
      "Events are categorized by severity.",
      "Additional investigation context can improve alert handling."
    ],
    conclusion: "Consistent event classification supports more structured security monitoring.",
    recommendations: [
      "Document alert triage procedures.",
      "Include investigation context in event records.",
      "Review severity classification regularly."
    ]
  }
];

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
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [selectedReport, setSelectedReport] =
    useState<SecurityReport | null>(null);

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
  }, [search, category, status]);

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
          <small>Rapports enregistrés dans la démonstration</small>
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
      </section>

      {selectedReport && (
        <section className="reports-panel reports-detail" aria-live="polite">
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

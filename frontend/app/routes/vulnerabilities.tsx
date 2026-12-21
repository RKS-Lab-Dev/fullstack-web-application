
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  createVulnerability,
  getVulnerabilities,
  updateVulnerabilityStatus,
  type Vulnerability,
  type VulnerabilitySeverity,
  type VulnerabilityStatus,
  type CreateVulnerabilityInput,
} from "../services/api";

const severityLabels: Record<VulnerabilitySeverity, string> = {
  low: "Faible",
  medium: "Moyenne",
  high: "Élevée",
  critical: "Critique",
};

const statusLabels: Record<VulnerabilityStatus, string> = {
  open: "Ouverte",
  in_progress: "En cours",
  resolved: "Résolue",
  accepted: "Acceptée",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Vulnerabilities() {
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    severity: "medium" as VulnerabilitySeverity,
    affected_asset: "",
    cve_id: "",
    cvss_score: "",
    remediation: "",
  });

  const loadVulnerabilities = useCallback(async () => {
    try {
      setError("");
      const result = await getVulnerabilities();
      setVulnerabilities(result.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger les vulnérabilités."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadVulnerabilities();
  }, [loadVulnerabilities]);

  const stats = useMemo(() => ({
    total: vulnerabilities.length,
    critical: vulnerabilities.filter((v) => v.severity === "critical").length,
    high: vulnerabilities.filter((v) => v.severity === "high").length,
    open: vulnerabilities.filter((v) => v.status === "open").length,
  }), [vulnerabilities]);

  const filteredVulnerabilities = useMemo(() => {
    const query = search.trim().toLowerCase();

    return vulnerabilities.filter((v) => {
      const matchesSearch =
        !query ||
        v.title.toLowerCase().includes(query) ||
        (v.cve_id ?? "").toLowerCase().includes(query) ||
        (v.affected_asset ?? "").toLowerCase().includes(query);

      const matchesSeverity =
        severityFilter === "all" || v.severity === severityFilter;

      const matchesStatus =
        statusFilter === "all" || v.status === statusFilter;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [vulnerabilities, search, severityFilter, statusFilter]);

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const payload: CreateVulnerabilityInput = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      severity: form.severity,
      affected_asset: form.affected_asset.trim() || null,
      cve_id: form.cve_id.trim() || null,
      cvss_score: form.cvss_score === "" ? null : Number(form.cvss_score),
      remediation: form.remediation.trim() || null,
    };

    try {
      await createVulnerability(payload);

      setForm({
        title: "",
        description: "",
        severity: "medium",
        affected_asset: "",
        cve_id: "",
        cvss_score: "",
        remediation: "",
      });

      setShowForm(false);
      setSuccess("Vulnérabilité enregistrée avec succès.");
      await loadVulnerabilities();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de créer la vulnérabilité."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(
    id: string,
    status: VulnerabilityStatus
  ) {
    setError("");
    setSuccess("");

    try {
      const updated = await updateVulnerabilityStatus(id, status);

      setVulnerabilities((current) =>
        current.map((v) => v.id === id ? updated : v)
      );

      setSuccess("Statut mis à jour.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de modifier le statut."
      );
    }
  }

  return (
    <main className="page-content vuln-page">
      <div className="vuln-header">
        <div>
          <div className="vuln-eyebrow">GESTION DE LA SÉCURITÉ</div>
          <h1>Vulnerability Management</h1>
          <p>Identifiez, priorisez et suivez les vulnérabilités de vos actifs.</p>
        </div>

        <div className="vuln-header-actions">
          <button
            className="vuln-button vuln-button-secondary"
            onClick={() => void loadVulnerabilities()}
            disabled={loading}
          >
            ↻ Actualiser
          </button>

          <button
            className="vuln-button vuln-button-primary"
            onClick={() => setShowForm((value) => !value)}
          >
            + Nouvelle vulnérabilité
          </button>
        </div>
      </div>

      {error && <div className="vuln-alert vuln-alert-error">{error}</div>}
      {success && <div className="vuln-alert vuln-alert-success">{success}</div>}

      <section className="vuln-stats">
        <article className="vuln-stat-card">
          <span>Total des vulnérabilités</span>
          <strong>{stats.total}</strong>
          <small>Enregistrées dans la base</small>
        </article>

        <article className="vuln-stat-card vuln-stat-critical">
          <span>Critiques</span>
          <strong>{stats.critical}</strong>
          <small>Priorité maximale</small>
        </article>

        <article className="vuln-stat-card vuln-stat-high">
          <span>Élevées</span>
          <strong>{stats.high}</strong>
          <small>À traiter rapidement</small>
        </article>

        <article className="vuln-stat-card">
          <span>Ouvertes</span>
          <strong>{stats.open}</strong>
          <small>En attente de traitement</small>
        </article>
      </section>

      {showForm && (
        <section className="vuln-panel vuln-form-panel">
          <div className="vuln-section-heading">
            <div>
              <h2>Nouvelle vulnérabilité</h2>
              <p>Renseignez les informations de sécurité.</p>
            </div>
          </div>

          <form onSubmit={handleCreate} className="vuln-form">
            <label>
              Titre *
              <input
                required
                maxLength={255}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Ex. Configuration SSH faible"
              />
            </label>

            <label>
              Gravité *
              <select
                value={form.severity}
                onChange={(e) =>
                  setForm({
                    ...form,
                    severity: e.target.value as VulnerabilitySeverity,
                  })
                }
              >
                <option value="low">Faible</option>
                <option value="medium">Moyenne</option>
                <option value="high">Élevée</option>
                <option value="critical">Critique</option>
              </select>
            </label>

            <label>
              Actif concerné
              <input
                value={form.affected_asset}
                onChange={(e) => setForm({ ...form, affected_asset: e.target.value })}
                placeholder="Ex. 192.168.1.10"
              />
            </label>

            <label>
              Identifiant CVE
              <input
                value={form.cve_id}
                onChange={(e) => setForm({ ...form, cve_id: e.target.value.toUpperCase() })}
                placeholder="CVE-2024-12345"
                pattern="CVE-[0-9]{4}-[0-9]{4,}"
                title="Format attendu : CVE-2024-12345"
              />
            </label>

            <label>
              Score CVSS (0 à 10)
              <input
                type="number"
                min="0"
                max="10"
                step="0.1"
                value={form.cvss_score}
                onChange={(e) => setForm({ ...form, cvss_score: e.target.value })}
                placeholder="Ex. 8.1"
              />
            </label>

            <label className="vuln-field-full">
              Description
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Décrivez la vulnérabilité..."
              />
            </label>

            <label className="vuln-field-full">
              Recommandation de correction
              <textarea
                rows={3}
                value={form.remediation}
                onChange={(e) => setForm({ ...form, remediation: e.target.value })}
                placeholder="Décrivez les mesures correctives..."
              />
            </label>

            <div className="vuln-form-actions vuln-field-full">
              <button
                type="button"
                className="vuln-button vuln-button-secondary"
                onClick={() => setShowForm(false)}
              >
                Annuler
              </button>

              <button
                type="submit"
                className="vuln-button vuln-button-primary"
                disabled={saving}
              >
                {saving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="vuln-panel">
        <div className="vuln-section-heading">
          <div>
            <h2>Inventaire des vulnérabilités</h2>
            <p>{filteredVulnerabilities.length} résultat(s)</p>
          </div>
        </div>

        <div className="vuln-filters">
          <input
            type="search"
            placeholder="Rechercher un titre, CVE ou actif..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
          >
            <option value="all">Toutes les gravités</option>
            <option value="critical">Critique</option>
            <option value="high">Élevée</option>
            <option value="medium">Moyenne</option>
            <option value="low">Faible</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Tous les statuts</option>
            <option value="open">Ouverte</option>
            <option value="in_progress">En cours</option>
            <option value="resolved">Résolue</option>
            <option value="accepted">Acceptée</option>
          </select>
        </div>

        {loading ? (
          <div className="vuln-empty">Chargement des vulnérabilités...</div>
        ) : filteredVulnerabilities.length === 0 ? (
          <div className="vuln-empty">
            Aucune vulnérabilité ne correspond à votre recherche.
          </div>
        ) : (
          <div className="vuln-table-wrapper">
            <table className="vuln-table">
              <thead>
                <tr>
                  <th>Vulnérabilité</th>
                  <th>Gravité</th>
                  <th>CVSS</th>
                  <th>Actif</th>
                  <th>Statut</th>
                  <th>Découverte</th>
                </tr>
              </thead>

              <tbody>
                {filteredVulnerabilities.map((vulnerability) => (
                  <tr key={vulnerability.id}>
                    <td>
                      <strong>{vulnerability.title}</strong>
                      {vulnerability.cve_id && (
                        <small className="vuln-cve">{vulnerability.cve_id}</small>
                      )}
                      {vulnerability.description && (
                        <small className="vuln-description">
                          {vulnerability.description}
                        </small>
                      )}
                      {vulnerability.remediation && (
                        <details className="vuln-remediation">
                          <summary>Voir la correction</summary>
                          <p>{vulnerability.remediation}</p>
                        </details>
                      )}
                    </td>

                    <td>
                      <span className={`vuln-severity severity-${vulnerability.severity}`}>
                        {severityLabels[vulnerability.severity]}
                      </span>
                    </td>

                    <td>
                      {vulnerability.cvss_score ?? "—"}
                    </td>

                    <td>{vulnerability.affected_asset ?? "—"}</td>

                    <td>
                      <select
                        className="vuln-status-select"
                        value={vulnerability.status}
                        onChange={(e) =>
                          void handleStatusChange(
                            vulnerability.id,
                            e.target.value as VulnerabilityStatus
                          )
                        }
                      >
                        {Object.entries(statusLabels).map(([value, label]) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </select>
                    </td>

                    <td>{formatDate(vulnerability.discovered_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}


import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getSecurityEvents,
  type SecurityEvent,
} from "../services/api";

const severityLabels: Record<SecurityEvent["severity"], string> = {
  low: "Faible",
  medium: "Moyenne",
  high: "Élevée",
  critical: "Critique",
};

export default function SOC() {
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getSecurityEvents();
      setEvents(result.data);
    } catch {
      setError("Impossible de charger les événements SOC.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return events.filter((event) => {
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        (event.source ?? "").toLowerCase().includes(query) ||
        event.event_type.toLowerCase().includes(query);

      const matchesSeverity =
        severityFilter === "all" ||
        event.severity === severityFilter;

      return matchesSearch && matchesSeverity;
    });
  }, [events, search, severityFilter]);

  const criticalCount = events.filter(
    (event) => event.severity === "critical"
  ).length;

  const highCount = events.filter(
    (event) => event.severity === "high"
  ).length;

  const mediumCount = events.filter(
    (event) => event.severity === "medium"
  ).length;

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("fr-FR", {
      dateStyle: "short",
      timeStyle: "short",
    });

  return (
    <main className="page-content soc-page">
      <div className="soc-header">
        <div>
          <span className="eyebrow">SECURITY OPERATIONS CENTER</span>
          <h1>Surveillance SOC</h1>
          <p>
            Surveillance et analyse des événements de sécurité.
          </p>
        </div>

        <button
          className="soc-refresh"
          onClick={() => void loadEvents()}
          disabled={loading}
        >
          ↻ {loading ? "Actualisation..." : "Actualiser"}
        </button>
      </div>

      <section className="soc-stats">
        <article className="soc-stat">
          <div className="soc-stat-label">Total des événements</div>
          <div className="soc-stat-value blue">{events.length}</div>
        </article>

        <article className="soc-stat">
          <div className="soc-stat-label">Critiques</div>
          <div className="soc-stat-value red">{criticalCount}</div>
        </article>

        <article className="soc-stat">
          <div className="soc-stat-label">Élevés</div>
          <div className="soc-stat-value orange">{highCount}</div>
        </article>

        <article className="soc-stat">
          <div className="soc-stat-label">Moyens</div>
          <div className="soc-stat-value green">{mediumCount}</div>
        </article>
      </section>

      <section className="soc-panel">
        <div className="soc-panel-heading">
          <div>
            <h2>Journal des événements</h2>
            <p>Événements enregistrés dans PostgreSQL</p>
          </div>

          <span className="soc-count">
            {filteredEvents.length} résultat(s)
          </span>
        </div>

        <div className="soc-filters">
          <input
            className="soc-search"
            type="search"
            placeholder="Rechercher un événement, une source..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            className="soc-select"
            value={severityFilter}
            onChange={(event) => setSeverityFilter(event.target.value)}
          >
            <option value="all">Toutes les gravités</option>
            <option value="critical">Critique</option>
            <option value="high">Élevée</option>
            <option value="medium">Moyenne</option>
            <option value="low">Faible</option>
          </select>
        </div>

        {loading && (
          <div className="soc-message">Chargement des événements...</div>
        )}

        {error && (
          <div className="soc-message soc-error" role="alert">
            {error}
            <p>
              <button className="soc-refresh" onClick={() => void loadEvents()}>
                Réessayer
              </button>
            </p>
          </div>
        )}

        {!loading && !error && filteredEvents.length === 0 && (
          <div className="soc-empty">
            Aucun événement ne correspond à ta recherche.
          </div>
        )}

        {!loading && !error && filteredEvents.length > 0 && (
          <div className="soc-table-wrap">
            <table className="soc-table">
              <thead>
                <tr>
                  <th>Événement</th>
                  <th>Type</th>
                  <th>Source</th>
                  <th>Gravité</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredEvents.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <div className="soc-event-title">{event.title}</div>
                      {event.description && (
                        <div className="soc-event-description">
                          {event.description}
                        </div>
                      )}
                    </td>

                    <td>{event.event_type}</td>
                    <td>{event.source ?? "Non renseignée"}</td>

                    <td>
                      <span className={`soc-badge severity-${event.severity}`}>
                        {severityLabels[event.severity]}
                      </span>
                    </td>

                    <td>
                      <time dateTime={event.created_at}>
                        {formatDate(event.created_at)}
                      </time>
                    </td>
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

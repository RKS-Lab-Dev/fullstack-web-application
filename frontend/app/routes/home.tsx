import { useState } from "react";
import type { Route } from "./+types/home";

const navigation = [
  { label: "Vue d'ensemble", icon: "◫" },
  { label: "SOC Monitoring", icon: "◉" },
  { label: "Pentest", icon: "⌘" },
  { label: "Vulnérabilités", icon: "◇" },
  { label: "Rapports", icon: "▤" },
];

const metrics = [
  { label: "Événements analysés", value: "12 845", change: "+12,8 %", tone: "blue", icon: "◉" },
  { label: "Alertes détectées", value: "24", change: "6 prioritaires", tone: "orange", icon: "⚠" },
  { label: "Vulnérabilités", value: "08", change: "3 critiques", tone: "red", icon: "◇" },
  { label: "Audits réalisés", value: "16", change: "Ce mois-ci", tone: "green", icon: "✓" },
];

const events = [
  { name: "Tentatives de connexion suspectes", source: "Serveur d'authentification", time: "Il y a 2 min", severity: "Élevée", status: "À examiner" },
  { name: "Scan de ports détecté", source: "Réseau interne", time: "Il y a 18 min", severity: "Moyenne", status: "En analyse" },
  { name: "Échec de connexion répété", source: "Application Web", time: "Il y a 35 min", severity: "Élevée", status: "À examiner" },
  { name: "Mise à jour des signatures", source: "Moteur de détection", time: "Il y a 1 h", severity: "Faible", status: "Résolu" },
];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CyberLab | Security Dashboard" },
    { name: "description", content: "Plateforme de démonstration de cybersécurité : SOC et Pentest." },
  ];
}

export default function Home() {
  const [activePage, setActivePage] = useState("Vue d'ensemble");

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="CyberLab accueil">
          <span className="brand-mark">C</span>
          <span>Cyber<span className="brand-light">Lab</span><small>SECURITY PLATFORM</small></span>
        </a>

        <div className="workspace-label">ESPACE DE TRAVAIL</div>
        <nav className="main-nav" aria-label="Navigation principale">
          {navigation.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${activePage === item.label ? "active" : ""}`}
              onClick={() => setActivePage(item.label)}
              type="button"
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.label === "SOC Monitoring" && <span className="nav-count">4</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="environment-card">
            <span className="environment-dot" />
            <div><strong>Environnement démo</strong><small>Mode local · Données fictives</small></div>
          </div>
          <button className="profile-button" type="button">
            <span className="avatar">A</span>
            <span className="profile-text"><strong>Administrateur</strong><small>Compte de démonstration</small></span>
            <span className="profile-menu">···</span>
          </button>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">CyberLab <span>/</span> <strong>{activePage}</strong></div>
          <div className="topbar-actions">
            <span className="system-status"><i /> Système opérationnel</span>
            <button className="icon-button" type="button" aria-label="Notifications">♧<span className="notification-dot" /></button>
            <span className="top-avatar">A</span>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">CENTRE DE COMMANDEMENT</div>
              <h1>{activePage}</h1>
              <p className="page-subtitle">Surveillez votre posture de sécurité et suivez vos activités.</p>
            </div>
            <div className="date-chip">◷ &nbsp; 20 décembre 2026</div>
          </div>

          <div className="demo-notice">
            <span>ⓘ</span>
            <p><strong>Mode démonstration :</strong> les indicateurs et événements affichés sont des exemples fictifs. Aucune surveillance réelle n'est actuellement connectée.</p>
          </div>

          <div className="section-heading">
            <div><h2>Vue globale</h2><p>Indicateurs clés de votre environnement</p></div>
            <span className="period-label">30 derniers jours⌄</span>
          </div>

          <div className="metrics-grid">
            {metrics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <div className="metric-top">
                  <span>{metric.label}</span>
                  <span className={`metric-icon ${metric.tone}`}>{metric.icon}</span>
                </div>
                <div className="metric-value">{metric.value}</div>
                <div className="metric-change">{metric.change}</div>
              </article>
            ))}
          </div>

          <div className="content-grid">
            <section className="panel activity-panel">
              <div className="panel-heading">
                <div><h2>Activité de sécurité</h2><p>Événements récents détectés</p></div>
                <button className="text-button" type="button" onClick={() => setActivePage("SOC Monitoring")}>Voir le SOC →</button>
              </div>
              <div className="event-list">
                {events.map((event) => (
                  <div className="event-row" key={event.name}>
                    <span className={`event-indicator ${event.severity.toLowerCase()}`} />
                    <div className="event-main"><strong>{event.name}</strong><small>{event.source}</small></div>
                    <span className={`severity ${event.severity.toLowerCase()}`}>{event.severity}</span>
                    <span className="event-time">{event.time}</span>
                  </div>
                ))}
              </div>
              <div className="panel-footnote">Données de démonstration · Actualisation non connectée</div>
            </section>

            <section className="panel posture-panel">
              <div className="panel-heading"><div><h2>Posture de sécurité</h2><p>Indicateur fictif de démonstration</p></div></div>
              <div className="score-wrap">
                <div className="score-ring"><div><strong>78</strong><span>/ 100</span></div></div>
              </div>
              <div className="score-caption"><span className="score-dot" /> Niveau de sécurité : <strong>Bon</strong></div>
              <div className="posture-divider" />
              <div className="posture-line"><span>Configuration</span><strong>82%</strong></div>
              <div className="progress-track"><span style={{ width: "82%" }} /></div>
              <div className="posture-line"><span>Gestion des vulnérabilités</span><strong>68%</strong></div>
              <div className="progress-track"><span style={{ width: "68%" }} /></div>
              <div className="posture-line"><span>Surveillance</span><strong>85%</strong></div>
              <div className="progress-track"><span style={{ width: "85%" }} /></div>
            </section>
          </div>

          <div className="section-heading modules-heading">
            <div><h2>Modules de sécurité</h2><p>Accédez à vos espaces de travail</p></div>
          </div>
          <div className="modules-grid">
            <button className="module-card" type="button" onClick={() => setActivePage("SOC Monitoring")}>
              <span className="module-icon soc-icon">◉</span><span className="module-arrow">↗</span>
              <strong>Security Operations Center</strong>
              <p>Surveillance, analyse des alertes et suivi des événements de sécurité.</p>
              <span className="module-link">Ouvrir le module →</span>
            </button>
            <button className="module-card" type="button" onClick={() => setActivePage("Pentest")}>
              <span className="module-icon pentest-icon">⌘</span><span className="module-arrow">↗</span>
              <strong>Penetration Testing</strong>
              <p>Gestion des audits autorisés, tests de sécurité et suivi des résultats.</p>
              <span className="module-link">Ouvrir le module →</span>
            </button>
            <button className="module-card" type="button" onClick={() => setActivePage("Vulnérabilités")}>
              <span className="module-icon vuln-icon">◇</span><span className="module-arrow">↗</span>
              <strong>Vulnerability Management</strong>
              <p>Centralisation, priorisation et suivi des vulnérabilités identifiées.</p>
              <span className="module-link">Ouvrir le module →</span>
            </button>
          </div>

          <footer className="dashboard-footer"><span>CYBERLAB © 2026</span><span>Plateforme en développement · Version 0.1.0</span></footer>
        </div>
      </section>
    </main>
  );
}

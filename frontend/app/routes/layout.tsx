
import { Link, Outlet } from "react-router";

export default function AppLayout() {
  return (
    <>
      <header style={{
        padding: "16px 28px",
        background: "#0d1526",
        borderBottom: "1px solid #223149",
        display: "flex",
        gap: "24px",
        alignItems: "center",
        flexWrap: "wrap"
      }}>
        <Link to="/" style={{ color: "#50d6c1", fontWeight: 800, textDecoration: "none" }}>
          CyberLab
        </Link>
        <nav style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
          <Link to="/" className="layout-link">Dashboard</Link>
          <Link to="/soc" className="layout-link">SOC</Link>
          <Link to="/pentest" className="layout-link">Pentest</Link>
          <Link to="/vulnerabilities" className="layout-link">Vulnérabilités</Link>
          <Link to="/reports" className="layout-link">Rapports</Link>
        </nav>
      </header>
      <Outlet />
    </>
  );
}

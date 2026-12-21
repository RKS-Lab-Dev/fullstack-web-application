const API_BASE_URL = "http://localhost:3000/api";

export interface DashboardMetric {
  id: number;
  label: string;
  value: number;
  change: string;
}

export interface DashboardEvent {
  id: number;
  type: "warning" | "info" | "critical" | "success";
  title: string;
  source: string;
  time: string;
}

export interface DashboardData {
  metrics: DashboardMetric[];
  recentEvents: DashboardEvent[];
}

interface DashboardResponse {
  status: string;
  mode: string;
  data: DashboardData;
}

export async function getDashboardData(): Promise<DashboardResponse> {
  const response = await fetch(`${API_BASE_URL}/dashboard`);

  if (!response.ok) {
    throw new Error(`Erreur API : HTTP ${response.status}`);
  }

  return response.json() as Promise<DashboardResponse>;
}

export interface SecurityEvent {
  id: number;
  event_type: string;
  title: string;
  description: string | null;
  source: string | null;
  severity: "low" | "medium" | "high" | "critical";
  created_at: string;
}

interface SecurityEventsResponse {
  status: string;
  count: number;
  data: SecurityEvent[];
}

export async function getSecurityEvents(): Promise<SecurityEventsResponse> {
  const response = await fetch(`${API_BASE_URL}/security-events`);

  if (!response.ok) {
    throw new Error(`Erreur API SOC : HTTP ${response.status}`);
  }

  return response.json() as Promise<SecurityEventsResponse>;
}


export type VulnerabilitySeverity = "low" | "medium" | "high" | "critical";

export type VulnerabilityStatus =
  | "open"
  | "in_progress"
  | "resolved"
  | "accepted";

export interface Vulnerability {
  id: string;
  title: string;
  description: string | null;
  severity: VulnerabilitySeverity;
  status: VulnerabilityStatus;
  affected_asset: string | null;
  discovered_at: string;
  cve_id: string | null;
  cvss_score: string | null;
  remediation: string | null;
}

interface VulnerabilitiesResponse {
  status: string;
  count: number;
  data: Vulnerability[];
}

export interface CreateVulnerabilityInput {
  title: string;
  description?: string | null;
  severity: VulnerabilitySeverity;
  status?: VulnerabilityStatus;
  affected_asset?: string | null;
  cve_id?: string | null;
  cvss_score?: number | null;
  remediation?: string | null;
}

export async function getVulnerabilities(): Promise<VulnerabilitiesResponse> {
  const response = await fetch(`${API_BASE_URL}/vulnerabilities`);

  if (!response.ok) {
    throw new Error(`Erreur API Vulnérabilités : HTTP ${response.status}`);
  }

  return response.json() as Promise<VulnerabilitiesResponse>;
}

export async function createVulnerability(
  vulnerability: CreateVulnerabilityInput
): Promise<Vulnerability> {
  const response = await fetch(`${API_BASE_URL}/vulnerabilities`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(vulnerability)
  });

  if (!response.ok) {
    throw new Error(`Erreur création vulnérabilité : HTTP ${response.status}`);
  }

  const result = await response.json() as {
    status: string;
    data: Vulnerability;
  };

  return result.data;
}

export async function updateVulnerabilityStatus(
  id: string,
  status: VulnerabilityStatus
): Promise<Vulnerability> {
  const response = await fetch(
    `${API_BASE_URL}/vulnerabilities/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status })
    }
  );

  if (!response.ok) {
    throw new Error(`Erreur modification statut : HTTP ${response.status}`);
  }

  const result = await response.json() as {
    status: string;
    data: Vulnerability;
  };

  return result.data;
}


export type PentestStatus =
  | "pending"
  | "running"
  | "completed"
  | "failed";

export interface PentestScan {
  id: string;
  target: string;
  scan_type: string;
  status: PentestStatus;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
}

interface PentestScansResponse {
  status: string;
  count: number;
  data: PentestScan[];
}

export interface CreatePentestScanInput {
  target: string;
  scan_type: string;
}

export async function getPentestScans(): Promise<PentestScansResponse> {
  const response = await fetch(`${API_BASE_URL}/pentest`);

  if (!response.ok) {
    throw new Error(`Erreur API Pentest : HTTP ${response.status}`);
  }

  return response.json() as Promise<PentestScansResponse>;
}

export async function createPentestScan(
  scan: CreatePentestScanInput
): Promise<PentestScan> {
  const response = await fetch(`${API_BASE_URL}/pentest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(scan)
  });

  if (!response.ok) {
    throw new Error(`Erreur création test : HTTP ${response.status}`);
  }

  const result = await response.json() as {
    status: string;
    data: PentestScan;
  };

  return result.data;
}

export async function updatePentestScanStatus(
  id: string,
  status: PentestStatus
): Promise<PentestScan> {
  const response = await fetch(
    `${API_BASE_URL}/pentest/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status })
    }
  );

  if (!response.ok) {
    throw new Error(`Erreur modification statut Pentest : HTTP ${response.status}`);
  }

  const result = await response.json() as {
    status: string;
    data: PentestScan;
  };

  return result.data;
}


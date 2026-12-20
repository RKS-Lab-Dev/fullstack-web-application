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

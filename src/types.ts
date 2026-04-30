export interface EnvVar {
  key: string;
  value: string;
  required: boolean;
  secret: boolean;
  description?: string;
}

export interface ServiceMetrics {
  totalTrades?: number;
  winRate?: string;
  pnl?: string;
  activePairs?: string[];
  dailyVolume?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  repo: string;
  branch: string;
  stack: string;
  server: string;
  ip: string;
  status: 'running' | 'stopped' | 'failed' | 'deploying';
  health: 'healthy' | 'unhealthy' | 'unknown';
  uptime: string;
  envs: EnvVar[];
  logs: string[];
  createdAt: string;
  lastDeployedAt: string;
  metrics?: ServiceMetrics;
}

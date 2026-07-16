// ==========================================
// SentinelX AI — Core Type Definitions
// ==========================================

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'analyst' | 'viewer';
  createdAt: string;
}

export interface Website {
  id: string;
  name: string;
  url: string;
  ownerId: string;
  status: 'active' | 'inactive' | 'scanning' | 'compromised';
  sslValid: boolean;
  sslExpiry?: string;
  lastScan?: string;
  threatScore: number;
  healthScore: number;
  createdAt: string;
}

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export interface Vulnerability {
  id: string;
  scanId: string;
  type: string;
  title: string;
  severity: Severity;
  description: string;
  fix: string;
  cvss?: number;
  cve?: string;
  location?: string;
  detectedAt: string;
}

export interface Scan {
  id: string;
  websiteId: string;
  date: string;
  duration: number; // seconds
  riskScore: number;
  status: 'pending' | 'running' | 'completed' | 'failed';
  vulnerabilities: Vulnerability[];
  visualChanges: VisualChange[];
  threatCount: number;
}

export interface VisualChange {
  id: string;
  scanId: string;
  region: string;
  changeType: 'added' | 'removed' | 'modified';
  description: string;
  severity: Severity;
  confidence: number;
  boundingBox: { x: number; y: number; width: number; height: number };
}

export interface Alert {
  id: string;
  websiteId: string;
  websiteName: string;
  severity: Severity;
  title: string;
  description: string;
  status: 'new' | 'acknowledged' | 'resolved' | 'escalated';
  channel: 'email' | 'slack' | 'telegram' | 'popup';
  createdAt: string;
  resolvedAt?: string;
}

export interface ThreatIntel {
  id: string;
  source: 'virustotal' | 'abuseipdb' | 'cisa';
  type: 'malware' | 'exploit' | 'malicious_ip' | 'cve';
  title: string;
  description: string;
  severity: Severity;
  date: string;
  indicators?: string[];
  reference?: string;
}

export interface RiskScore {
  overall: number;
  breakdown: {
    cvss: number;
    websiteCriticality: number;
    threatFeed: number;
    historicalAttacks: number;
    visualChanges: number;
    behaviorScore: number;
  };
  level: 'critical' | 'high' | 'medium' | 'low';
  aiExplanation: string;
  recommendations: string[];
}

export interface Report {
  id: string;
  websiteId: string;
  websiteName: string;
  generatedAt: string;
  type: 'full' | 'executive' | 'compliance';
  summary: string;
  riskScore: number;
  vulnerabilityCount: number;
  threatCount: number;
}

export interface AuditLog {
  id: string;
  action: string;
  userId: string;
  userName: string;
  timestamp: string;
  details: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface DashboardStats {
  protectedWebsites: number;
  liveThreats: number;
  criticalVulnerabilities: number;
  aiHealthScore: number;
  lastScan: string;
  complianceScore: number;
}

export interface ThreatTrendPoint {
  date: string;
  threats: number;
  resolved: number;
  critical: number;
}

export interface RiskDistribution {
  name: string;
  value: number;
  color: string;
}

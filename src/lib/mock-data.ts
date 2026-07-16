// ==========================================
// SentinelX AI — Comprehensive Mock Data
// ==========================================

import {
  Website, Scan, Vulnerability, Alert, ThreatIntel,
  RiskScore, Report, AuditLog, DashboardStats,
  ThreatTrendPoint, RiskDistribution, ChatMessage
} from '@/types';

// ── Dashboard Stats ──────────────────────────────
export const mockDashboardStats: DashboardStats = {
  protectedWebsites: 6,
  liveThreats: 3,
  criticalVulnerabilities: 7,
  aiHealthScore: 87,
  lastScan: new Date(Date.now() - 1200000).toISOString(),
  complianceScore: 92,
};

// ── Websites ─────────────────────────────────────
export const mockWebsites: Website[] = [
  {
    id: 'ws-001',
    name: 'Nexus Corp',
    url: 'https://nexuscorp.com',
    ownerId: 'user-001',
    status: 'compromised',
    sslValid: true,
    sslExpiry: '2027-03-15T00:00:00Z',
    lastScan: new Date(Date.now() - 600000).toISOString(),
    threatScore: 94,
    healthScore: 23,
    createdAt: '2025-06-01T10:00:00Z',
  },
  {
    id: 'ws-002',
    name: 'CloudPay Solutions',
    url: 'https://cloudpay.io',
    ownerId: 'user-001',
    status: 'active',
    sslValid: true,
    sslExpiry: '2027-08-20T00:00:00Z',
    lastScan: new Date(Date.now() - 3600000).toISOString(),
    threatScore: 12,
    healthScore: 96,
    createdAt: '2025-07-15T08:00:00Z',
  },
  {
    id: 'ws-003',
    name: 'EduPortal Global',
    url: 'https://eduportal.org',
    ownerId: 'user-001',
    status: 'active',
    sslValid: false,
    sslExpiry: '2025-12-01T00:00:00Z',
    lastScan: new Date(Date.now() - 7200000).toISOString(),
    threatScore: 45,
    healthScore: 68,
    createdAt: '2025-04-10T14:00:00Z',
  },
  {
    id: 'ws-004',
    name: 'GovSecure Platform',
    url: 'https://govsecure.gov',
    ownerId: 'user-001',
    status: 'scanning',
    sslValid: true,
    sslExpiry: '2027-11-30T00:00:00Z',
    lastScan: new Date(Date.now() - 1800000).toISOString(),
    threatScore: 28,
    healthScore: 82,
    createdAt: '2025-09-05T09:00:00Z',
  },
  {
    id: 'ws-005',
    name: 'HealthNet Systems',
    url: 'https://healthnet.care',
    ownerId: 'user-001',
    status: 'active',
    sslValid: true,
    sslExpiry: '2027-06-15T00:00:00Z',
    lastScan: new Date(Date.now() - 5400000).toISOString(),
    threatScore: 8,
    healthScore: 98,
    createdAt: '2025-05-20T11:00:00Z',
  },
  {
    id: 'ws-006',
    name: 'Demo Company',
    url: 'https://demo-company.com',
    ownerId: 'user-001',
    status: 'active',
    sslValid: true,
    sslExpiry: '2027-09-01T00:00:00Z',
    lastScan: new Date(Date.now() - 900000).toISOString(),
    threatScore: 35,
    healthScore: 74,
    createdAt: '2025-11-01T16:00:00Z',
  },
];

// ── Vulnerabilities ──────────────────────────────
export const mockVulnerabilities: Vulnerability[] = [
  {
    id: 'vuln-001', scanId: 'scan-001', type: 'SQL Injection',
    title: 'SQL Injection in Login Form',
    severity: 'critical',
    description: 'The login form is vulnerable to SQL injection attacks. An attacker can bypass authentication by injecting malicious SQL code into the username field.',
    fix: 'Use parameterized queries or prepared statements. Implement input validation and sanitization on all user inputs.',
    cvss: 9.8, cve: 'CVE-2024-1234', location: '/api/auth/login',
    detectedAt: new Date(Date.now() - 600000).toISOString(),
  },
  {
    id: 'vuln-002', scanId: 'scan-001', type: 'Cross-Site Scripting (XSS)',
    title: 'Stored XSS in Comment Section',
    severity: 'high',
    description: 'The comment section does not sanitize user input, allowing stored XSS attacks that execute malicious scripts when other users view comments.',
    fix: 'Implement output encoding and Content Security Policy (CSP) headers. Use DOMPurify for HTML sanitization.',
    cvss: 7.5, cve: 'CVE-2024-5678', location: '/blog/comments',
    detectedAt: new Date(Date.now() - 600000).toISOString(),
  },
  {
    id: 'vuln-003', scanId: 'scan-001', type: 'Missing Security Headers',
    title: 'Missing Content-Security-Policy Header',
    severity: 'medium',
    description: 'The application does not set a Content-Security-Policy header, making it susceptible to various injection attacks.',
    fix: 'Add Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, and Strict-Transport-Security headers.',
    cvss: 5.3, location: 'All pages',
    detectedAt: new Date(Date.now() - 600000).toISOString(),
  },
  {
    id: 'vuln-004', scanId: 'scan-001', type: 'Open Ports',
    title: 'Unnecessary Open Ports Detected',
    severity: 'medium',
    description: 'Ports 8080, 3306, and 6379 are publicly accessible. These expose internal services to potential attacks.',
    fix: 'Close unnecessary ports using firewall rules. Restrict access to internal services via VPN or IP whitelisting.',
    cvss: 6.1, location: 'Server: 203.0.113.42',
    detectedAt: new Date(Date.now() - 600000).toISOString(),
  },
  {
    id: 'vuln-005', scanId: 'scan-001', type: 'Weak SSL/TLS',
    title: 'TLS 1.0 Still Enabled',
    severity: 'high',
    description: 'The server supports TLS 1.0 which is deprecated and vulnerable to BEAST and POODLE attacks.',
    fix: 'Disable TLS 1.0 and 1.1. Enable only TLS 1.2+ with strong cipher suites.',
    cvss: 7.4, location: 'SSL Configuration',
    detectedAt: new Date(Date.now() - 600000).toISOString(),
  },
  {
    id: 'vuln-006', scanId: 'scan-001', type: 'Admin Panel Exposed',
    title: 'Admin Panel Publicly Accessible',
    severity: 'critical',
    description: 'The admin panel at /admin is accessible without IP restrictions or additional authentication layers.',
    fix: 'Restrict admin panel access to specific IP ranges. Implement multi-factor authentication for admin accounts.',
    cvss: 9.1, location: '/admin',
    detectedAt: new Date(Date.now() - 600000).toISOString(),
  },
  {
    id: 'vuln-007', scanId: 'scan-002', type: 'Insecure Cookies',
    title: 'Session Cookie Missing Secure Flag',
    severity: 'low',
    description: 'Session cookies are not marked with the Secure flag, allowing them to be transmitted over unencrypted connections.',
    fix: 'Set the Secure and HttpOnly flags on all session cookies. Enable SameSite attribute.',
    cvss: 3.1, location: 'Cookie: session_id',
    detectedAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

// ── Scans ────────────────────────────────────────
export const mockScans: Scan[] = [
  {
    id: 'scan-001', websiteId: 'ws-001',
    date: new Date(Date.now() - 600000).toISOString(),
    duration: 127, riskScore: 94, status: 'completed',
    vulnerabilities: mockVulnerabilities.filter(v => v.scanId === 'scan-001'),
    visualChanges: [
      {
        id: 'vc-001', scanId: 'scan-001', region: 'Header',
        changeType: 'modified', description: 'Logo replaced with unauthorized image',
        severity: 'critical', confidence: 97,
        boundingBox: { x: 20, y: 10, width: 200, height: 60 },
      },
      {
        id: 'vc-002', scanId: 'scan-001', region: 'Banner',
        changeType: 'added', description: 'Suspicious banner with external links added',
        severity: 'high', confidence: 94,
        boundingBox: { x: 0, y: 70, width: 800, height: 120 },
      },
      {
        id: 'vc-003', scanId: 'scan-001', region: 'Footer',
        changeType: 'modified', description: 'Footer links redirected to phishing domains',
        severity: 'critical', confidence: 91,
        boundingBox: { x: 10, y: 680, width: 780, height: 40 },
      },
    ],
    threatCount: 5,
  },
  {
    id: 'scan-002', websiteId: 'ws-002',
    date: new Date(Date.now() - 3600000).toISOString(),
    duration: 89, riskScore: 12, status: 'completed',
    vulnerabilities: mockVulnerabilities.filter(v => v.scanId === 'scan-002'),
    visualChanges: [],
    threatCount: 0,
  },
  {
    id: 'scan-003', websiteId: 'ws-003',
    date: new Date(Date.now() - 7200000).toISOString(),
    duration: 156, riskScore: 45, status: 'completed',
    vulnerabilities: [],
    visualChanges: [],
    threatCount: 2,
  },
];

// ── Alerts ───────────────────────────────────────
export const mockAlerts: Alert[] = [
  {
    id: 'alert-001', websiteId: 'ws-001', websiteName: 'Nexus Corp',
    severity: 'critical', title: 'Website Defacement Detected',
    description: 'Visual analysis detected unauthorized modifications to the website header and footer. Logo has been replaced and footer links redirect to external phishing domains.',
    status: 'new', channel: 'slack',
    createdAt: new Date(Date.now() - 300000).toISOString(),
  },
  {
    id: 'alert-002', websiteId: 'ws-001', websiteName: 'Nexus Corp',
    severity: 'critical', title: 'SQL Injection Vulnerability Found',
    description: 'Critical SQL injection vulnerability detected in the login form. Immediate action required to prevent authentication bypass.',
    status: 'new', channel: 'email',
    createdAt: new Date(Date.now() - 600000).toISOString(),
  },
  {
    id: 'alert-003', websiteId: 'ws-003', websiteName: 'EduPortal Global',
    severity: 'high', title: 'SSL Certificate Expired',
    description: 'The SSL certificate for eduportal.org expired on Dec 1, 2025. Users are seeing security warnings when visiting the site.',
    status: 'acknowledged', channel: 'email',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'alert-004', websiteId: 'ws-004', websiteName: 'GovSecure Platform',
    severity: 'medium', title: 'Unusual Traffic Pattern',
    description: 'AI detected a 340% increase in requests from IP range 185.220.x.x, which is associated with known Tor exit nodes.',
    status: 'new', channel: 'popup',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    id: 'alert-005', websiteId: 'ws-006', websiteName: 'Demo Company',
    severity: 'low', title: 'Missing Security Headers',
    description: 'The application is not setting recommended security headers including Content-Security-Policy and X-Frame-Options.',
    status: 'resolved', channel: 'email',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    resolvedAt: new Date(Date.now() - 43200000).toISOString(),
  },
  {
    id: 'alert-006', websiteId: 'ws-001', websiteName: 'Nexus Corp',
    severity: 'critical', title: 'Malicious JavaScript Injection',
    description: 'Obfuscated JavaScript detected in the page source that attempts to exfiltrate user credentials via a third-party domain.',
    status: 'new', channel: 'slack',
    createdAt: new Date(Date.now() - 180000).toISOString(),
  },
];

// ── Threat Intelligence ──────────────────────────
export const mockThreatIntel: ThreatIntel[] = [
  {
    id: 'ti-001', source: 'virustotal', type: 'malware',
    title: 'Trojan.JS.Agent detected on nexuscorp.com',
    description: 'VirusTotal flagged embedded JavaScript as malicious. 34/68 engines detected the threat.',
    severity: 'critical', date: new Date(Date.now() - 300000).toISOString(),
    indicators: ['nexuscorp.com/js/analytics.js', 'MD5: a1b2c3d4e5f6...'],
    reference: 'https://virustotal.com/report/abc123',
  },
  {
    id: 'ti-002', source: 'abuseipdb', type: 'malicious_ip',
    title: 'IP 185.220.101.42 flagged as malicious',
    description: 'This IP has been reported 847 times for brute force attacks, web scraping, and port scanning.',
    severity: 'high', date: new Date(Date.now() - 1800000).toISOString(),
    indicators: ['185.220.101.42', 'AS205100'],
    reference: 'https://abuseipdb.com/check/185.220.101.42',
  },
  {
    id: 'ti-003', source: 'cisa', type: 'cve',
    title: 'CVE-2024-1234 added to CISA KEV',
    description: 'SQL Injection vulnerability in common web frameworks has been added to CISA Known Exploited Vulnerabilities catalog. Active exploitation confirmed.',
    severity: 'critical', date: new Date(Date.now() - 86400000).toISOString(),
    indicators: ['CVE-2024-1234', 'CVSS: 9.8'],
    reference: 'https://cisa.gov/kev',
  },
  {
    id: 'ti-004', source: 'virustotal', type: 'exploit',
    title: 'Phishing kit detected in website assets',
    description: 'Known phishing kit signature identified in recently added website files. Kit targets banking credentials.',
    severity: 'critical', date: new Date(Date.now() - 600000).toISOString(),
    indicators: ['phishing-kit-v2.zip', '/assets/login-clone/'],
  },
  {
    id: 'ti-005', source: 'cisa', type: 'cve',
    title: 'CVE-2024-9876 — Critical RCE in Node.js',
    description: 'Remote code execution vulnerability affecting Node.js versions prior to 20.11.0. Immediate patching recommended.',
    severity: 'high', date: new Date(Date.now() - 172800000).toISOString(),
    indicators: ['CVE-2024-9876', 'CVSS: 8.1'],
    reference: 'https://cisa.gov/kev',
  },
];

// ── Risk Score ───────────────────────────────────
export const mockRiskScore: RiskScore = {
  overall: 89,
  breakdown: {
    cvss: 9.8,
    websiteCriticality: 8.5,
    threatFeed: 9.2,
    historicalAttacks: 7.1,
    visualChanges: 9.5,
    behaviorScore: 8.8,
  },
  level: 'critical',
  aiExplanation: 'The website shows signs of an active phishing attack. Header modifications combined with malicious JavaScript injection suggest credential theft is the primary objective. The attack pattern matches known APT-29 TTPs. Immediate action is recommended to prevent further data exfiltration.',
  recommendations: [
    'Immediately take the website offline or enable maintenance mode',
    'Restore from the last known clean backup (before visual changes)',
    'Rotate all admin credentials and API keys',
    'Scan the server for additional backdoors or web shells',
    'Implement Web Application Firewall (WAF) rules',
    'Enable Content Security Policy headers to prevent script injection',
    'Report the incident to relevant CERT/CSIRT',
  ],
};

// ── Reports ──────────────────────────────────────
export const mockReports: Report[] = [
  {
    id: 'rpt-001', websiteId: 'ws-001', websiteName: 'Nexus Corp',
    generatedAt: new Date(Date.now() - 600000).toISOString(),
    type: 'full', summary: 'Critical security incident detected. Website defacement with credential theft attempt.',
    riskScore: 94, vulnerabilityCount: 6, threatCount: 5,
  },
  {
    id: 'rpt-002', websiteId: 'ws-002', websiteName: 'CloudPay Solutions',
    generatedAt: new Date(Date.now() - 86400000).toISOString(),
    type: 'executive', summary: 'All systems operational. Minor configuration improvements recommended.',
    riskScore: 12, vulnerabilityCount: 1, threatCount: 0,
  },
  {
    id: 'rpt-003', websiteId: 'ws-003', websiteName: 'EduPortal Global',
    generatedAt: new Date(Date.now() - 172800000).toISOString(),
    type: 'compliance', summary: 'SSL certificate expired. Several compliance issues identified.',
    riskScore: 45, vulnerabilityCount: 3, threatCount: 2,
  },
];

// ── Audit Logs ───────────────────────────────────
export const mockAuditLogs: AuditLog[] = [
  { id: 'log-001', action: 'scan_initiated', userId: 'user-001', userName: 'Admin', timestamp: new Date(Date.now() - 600000).toISOString(), details: 'Full scan initiated for nexuscorp.com' },
  { id: 'log-002', action: 'alert_created', userId: 'system', userName: 'System', timestamp: new Date(Date.now() - 300000).toISOString(), details: 'Critical alert: Website defacement detected on nexuscorp.com' },
  { id: 'log-003', action: 'website_added', userId: 'user-001', userName: 'Admin', timestamp: new Date(Date.now() - 86400000).toISOString(), details: 'Added demo-company.com for monitoring' },
  { id: 'log-004', action: 'report_generated', userId: 'user-001', userName: 'Admin', timestamp: new Date(Date.now() - 600000).toISOString(), details: 'Full security report generated for nexuscorp.com' },
  { id: 'log-005', action: 'alert_resolved', userId: 'user-001', userName: 'Admin', timestamp: new Date(Date.now() - 43200000).toISOString(), details: 'Alert resolved: Missing security headers on demo-company.com' },
];

// ── Threat Trend Data (30 days) ──────────────────
export const mockThreatTrend: ThreatTrendPoint[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  const baseThreats = Math.floor(Math.random() * 5) + 1;
  const spike = i > 24 ? Math.floor(Math.random() * 8) + 3 : 0;
  return {
    date: date.toISOString().split('T')[0],
    threats: baseThreats + spike,
    resolved: Math.max(0, baseThreats + spike - Math.floor(Math.random() * 3)),
    critical: Math.floor((baseThreats + spike) * 0.3),
  };
});

// ── Risk Distribution ────────────────────────────
export const mockRiskDistribution: RiskDistribution[] = [
  { name: 'Critical', value: 7, color: '#ff2d55' },
  { name: 'High', value: 12, color: '#ff6b35' },
  { name: 'Medium', value: 18, color: '#ffcc02' },
  { name: 'Low', value: 8, color: '#34c759' },
  { name: 'Info', value: 5, color: '#5ac8fa' },
];

// ── AI Chat Messages ─────────────────────────────
export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg-001', role: 'user', content: 'Explain the SQL injection vulnerability found on nexuscorp.com',
    timestamp: new Date(Date.now() - 120000).toISOString(),
  },
  {
    id: 'msg-002', role: 'assistant',
    content: `## SQL Injection Vulnerability — nexuscorp.com

**Location:** \`/api/auth/login\`
**CVSS Score:** 9.8 (Critical)
**CVE:** CVE-2024-1234

### What was found
The login endpoint directly concatenates user input into SQL queries without parameterization. An attacker can inject malicious SQL to:

- **Bypass authentication** entirely
- **Extract sensitive data** from the database
- **Modify or delete records**

### Example Attack Vector
\`\`\`
Username: ' OR '1'='1' --
Password: anything
\`\`\`

### Recommended Fix
1. Use **parameterized queries** or prepared statements
2. Implement **input validation** with strict whitelisting
3. Apply the **principle of least privilege** for DB accounts
4. Enable **WAF rules** to detect SQL injection patterns
5. Add **rate limiting** on the login endpoint

### Priority: 🔴 Immediate action required`,
    timestamp: new Date(Date.now() - 110000).toISOString(),
  },
];

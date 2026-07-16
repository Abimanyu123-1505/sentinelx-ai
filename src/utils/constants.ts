// ==========================================
// SentinelX AI — Constants
// ==========================================

export const APP_NAME = 'SentinelX AI';
export const APP_DESCRIPTION = 'Intelligent Website Defacement Detection & Vulnerability Assessment Platform';

export const SEVERITY_LEVELS = ['critical', 'high', 'medium', 'low', 'info'] as const;

export const SCAN_STAGES = [
  'Initializing scan...',
  'Checking DNS records...',
  'Analyzing SSL certificate...',
  'Scanning open ports...',
  'Testing for SQL injection...',
  'Testing for XSS vulnerabilities...',
  'Checking security headers...',
  'Analyzing visual changes...',
  'Running AI risk assessment...',
  'Generating report...',
  'Scan complete.',
] as const;

export const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Websites', href: '/websites', icon: 'Globe' },
  { label: 'Threats', href: '/alerts', icon: 'ShieldAlert' },
  { label: 'Reports', href: '/reports', icon: 'FileText' },
  { label: 'Settings', href: '/settings', icon: 'Settings' },
] as const;

export const VULNERABILITY_TYPES = [
  'SQL Injection',
  'Cross-Site Scripting (XSS)',
  'Missing Security Headers',
  'Open Ports',
  'Weak SSL/TLS',
  'Admin Panel Exposed',
  'Directory Traversal',
  'CSRF Vulnerability',
  'Insecure Cookies',
  'Information Disclosure',
] as const;

export const DEMO_WEBSITES = [
  { name: 'Nexus Corp', url: 'https://nexuscorp.com' },
  { name: 'CloudPay Solutions', url: 'https://cloudpay.io' },
  { name: 'EduPortal Global', url: 'https://eduportal.org' },
  { name: 'GovSecure Platform', url: 'https://govsecure.gov' },
  { name: 'HealthNet Systems', url: 'https://healthnet.care' },
  { name: 'Demo Company', url: 'https://demo-company.com' },
] as const;

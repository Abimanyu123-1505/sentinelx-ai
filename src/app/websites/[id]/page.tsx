'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useWebsiteStore } from '@/stores/website-store';
import { mockVulnerabilities, mockScans, mockRiskScore } from '@/lib/mock-data';
import { getSeverityBg, formatRelativeTime } from '@/utils/formatters';
import { use } from 'react';
import {
  Globe, Shield, ShieldAlert, Eye, Bug, FileText, Activity,
  AlertTriangle, CheckCircle, ExternalLink, ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

export default function WebsiteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { websites } = useWebsiteStore();
  const website = websites.find((w) => w.id === id);
  const [activeTab, setActiveTab] = React.useState('overview');

  if (!website) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-[var(--sx-text-muted)]">Website not found</p>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    { id: 'visual', label: 'Visual Changes', icon: Eye },
    { id: 'vulnerabilities', label: 'Vulnerabilities', icon: Bug },
    { id: 'threats', label: 'Threats', icon: ShieldAlert },
    { id: 'logs', label: 'Logs', icon: Activity },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Back + Header */}
      <Link href="/websites" className="flex items-center gap-2 text-sm text-[var(--sx-text-muted)] hover:text-[var(--sx-text-primary)] mb-4 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Websites
      </Link>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[var(--sx-bg-tertiary)] flex items-center justify-center border border-[var(--sx-border)]">
            <Globe className="w-6 h-6 text-[var(--sx-cyan)]" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{website.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-[var(--sx-text-muted)]">{website.url}</span>
              <ExternalLink className="w-3 h-3 text-[var(--sx-text-muted)]" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`status-dot ${website.status === 'compromised' ? 'status-dot-danger' : 'status-dot-active'}`} />
          <span className={`text-sm font-medium capitalize ${website.status === 'compromised' ? 'text-[var(--sx-red)]' : 'text-[var(--sx-green)]'}`}>
            {website.status}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-[var(--sx-border)] overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-[var(--sx-red)] text-[var(--sx-red)]'
                  : 'border-transparent text-[var(--sx-text-muted)] hover:text-[var(--sx-text-primary)]'
              }`}>
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-sx p-6">
            <h3 className="text-sm font-semibold mb-3">Security Score</h3>
            <div className="text-4xl font-bold" style={{ color: website.threatScore >= 70 ? 'var(--sx-red)' : 'var(--sx-green)' }}>
              {website.healthScore}<span className="text-lg text-[var(--sx-text-muted)]">/100</span>
            </div>
            <p className="text-xs text-[var(--sx-text-muted)] mt-2">Last updated {website.lastScan ? formatRelativeTime(website.lastScan) : 'Never'}</p>
          </div>
          <div className="card-sx p-6">
            <h3 className="text-sm font-semibold mb-3">Vulnerabilities</h3>
            <div className="text-4xl font-bold text-[var(--sx-orange)]">{mockVulnerabilities.length}</div>
            <p className="text-xs text-[var(--sx-text-muted)] mt-2">2 Critical, 2 High, 1 Medium</p>
          </div>
          <div className="card-sx p-6">
            <h3 className="text-sm font-semibold mb-3">SSL Status</h3>
            <div className="flex items-center gap-2">
              {website.sslValid ? <CheckCircle className="w-6 h-6 text-[var(--sx-green)]" /> : <AlertTriangle className="w-6 h-6 text-[var(--sx-red)]" />}
              <span className={`text-lg font-bold ${website.sslValid ? 'text-[var(--sx-green)]' : 'text-[var(--sx-red)]'}`}>
                {website.sslValid ? 'Valid' : 'Expired'}
              </span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'visual' && (
        <div className="space-y-6">
          <div className="card-sx p-6">
            <h3 className="text-sm font-semibold mb-4">Visual Defacement Detection</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Original */}
              <div className="rounded-lg overflow-hidden border border-[var(--sx-border)]">
                <div className="bg-[var(--sx-bg-tertiary)] px-3 py-2 text-xs font-medium">Original</div>
                <div className="h-48 bg-[var(--sx-bg-card)] flex items-center justify-center">
                  <div className="text-center">
                    <Globe className="w-8 h-8 text-[var(--sx-text-muted)] mx-auto mb-2" />
                    <span className="text-xs text-[var(--sx-text-muted)]">Original Screenshot</span>
                  </div>
                </div>
              </div>
              {/* Modified */}
              <div className="rounded-lg overflow-hidden border border-[var(--sx-red)]/30">
                <div className="bg-[var(--sx-red)]/10 px-3 py-2 text-xs font-medium text-[var(--sx-red)]">Modified (Defaced)</div>
                <div className="h-48 bg-[var(--sx-bg-card)] flex items-center justify-center relative">
                  <div className="text-center">
                    <ShieldAlert className="w-8 h-8 text-[var(--sx-red)] mx-auto mb-2" />
                    <span className="text-xs text-[var(--sx-red)]">Changes Detected</span>
                  </div>
                  {/* Heatmap overlay simulation */}
                  <div className="absolute top-2 left-2 right-2 h-12 rounded bg-[var(--sx-red)]/20 border border-[var(--sx-red)]/40 flex items-center justify-center">
                    <span className="text-[10px] text-[var(--sx-red)]">Header Modified</span>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 h-8 rounded bg-[var(--sx-red)]/20 border border-[var(--sx-red)]/40 flex items-center justify-center">
                    <span className="text-[10px] text-[var(--sx-red)]">Footer Changed</span>
                  </div>
                </div>
              </div>
              {/* Diff Heatmap */}
              <div className="rounded-lg overflow-hidden border border-[var(--sx-orange)]/30">
                <div className="bg-[var(--sx-orange)]/10 px-3 py-2 text-xs font-medium text-[var(--sx-orange)]">Difference Heatmap</div>
                <div className="h-48 bg-[var(--sx-bg-card)] relative overflow-hidden">
                  <div className="absolute inset-0" style={{
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(255,45,85,0.03) 10px, rgba(255,45,85,0.03) 20px)'
                  }} />
                  <div className="absolute top-3 left-3 right-3 h-14 rounded-lg" style={{ background: 'linear-gradient(90deg, rgba(255,45,85,0.4), rgba(255,107,53,0.3))' }} />
                  <div className="absolute bottom-3 left-3 right-3 h-10 rounded-lg" style={{ background: 'linear-gradient(90deg, rgba(255,45,85,0.35), rgba(255,204,2,0.2))' }} />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="text-[10px] text-[var(--sx-orange)] font-medium">97% confidence</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Explanation */}
            <div className="mt-4 p-4 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]">
              <h4 className="text-xs font-semibold text-[var(--sx-cyan)] mb-2 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5" /> AI Analysis
              </h4>
              <ul className="space-y-1.5">
                <li className="text-xs text-[var(--sx-text-secondary)] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--sx-red)]" /> Logo replaced with unauthorized image
                </li>
                <li className="text-xs text-[var(--sx-text-secondary)] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--sx-red)]" /> Header modified — suspicious banner added
                </li>
                <li className="text-xs text-[var(--sx-text-secondary)] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--sx-orange)]" /> Footer links redirected to phishing domains
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'vulnerabilities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockVulnerabilities.map((vuln, i) => (
            <motion.div key={vuln.id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }} className="card-sx p-5">
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${getSeverityBg(vuln.severity)}`}>
                  {vuln.severity.toUpperCase()}
                </span>
                {vuln.cvss && <span className="text-xs text-[var(--sx-text-muted)]">CVSS: {vuln.cvss}</span>}
              </div>
              <h3 className="text-sm font-semibold mb-2">{vuln.title}</h3>
              <p className="text-xs text-[var(--sx-text-secondary)] mb-3 line-clamp-2">{vuln.description}</p>
              <div className="pt-3 border-t border-[var(--sx-border)]">
                <h4 className="text-[10px] font-semibold text-[var(--sx-green)] mb-1">FIX</h4>
                <p className="text-[10px] text-[var(--sx-text-muted)] line-clamp-2">{vuln.fix}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'threats' && (
        <div className="card-sx p-6">
          <h3 className="text-sm font-semibold mb-4">AI Risk Assessment</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {Object.entries(mockRiskScore.breakdown).map(([key, value]) => (
              <div key={key} className="p-3 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]">
                <p className="text-[10px] text-[var(--sx-text-muted)] uppercase tracking-wider mb-1">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </p>
                <p className="text-lg font-bold">{value}<span className="text-xs text-[var(--sx-text-muted)]">/10</span></p>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-lg bg-[var(--sx-red)]/5 border border-[var(--sx-red)]/20">
            <p className="text-sm font-semibold text-[var(--sx-red)] mb-2">AI says: Likely phishing attack. Immediate action recommended.</p>
            <p className="text-xs text-[var(--sx-text-secondary)]">{mockRiskScore.aiExplanation}</p>
          </div>
          <div className="mt-4 space-y-2">
            <h4 className="text-xs font-semibold text-[var(--sx-cyan)]">Recommendations</h4>
            {mockRiskScore.recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-xs text-[var(--sx-cyan)] mt-0.5">{i + 1}.</span>
                <span className="text-xs text-[var(--sx-text-secondary)]">{rec}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="card-sx p-6">
          <h3 className="text-sm font-semibold mb-4">Activity Logs</h3>
          <div className="space-y-3">
            {[
              { time: '10:05 AM', action: 'Alert dispatched via Slack', type: 'alert' },
              { time: '10:02 AM', action: 'AI analysis complete — Risk: 94%', type: 'ai' },
              { time: '10:01 AM', action: 'Visual changes detected in header and footer', type: 'detection' },
              { time: '10:00 AM', action: 'Full security scan initiated', type: 'scan' },
              { time: '09:45 AM', action: 'Scheduled monitoring check — no changes', type: 'info' },
            ].map((log, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-[var(--sx-bg-tertiary)]">
                <span className="text-xs text-[var(--sx-text-muted)] w-16">{log.time}</span>
                <div className={`w-2 h-2 rounded-full ${
                  log.type === 'alert' ? 'bg-[var(--sx-red)]' :
                  log.type === 'ai' ? 'bg-[var(--sx-purple)]' :
                  log.type === 'detection' ? 'bg-[var(--sx-orange)]' :
                  log.type === 'scan' ? 'bg-[var(--sx-cyan)]' : 'bg-[var(--sx-text-muted)]'
                }`} />
                <span className="text-xs text-[var(--sx-text-secondary)]">{log.action}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

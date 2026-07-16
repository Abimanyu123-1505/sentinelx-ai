'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText, Download, Plus, Eye, Calendar, Shield, AlertTriangle, Bug
} from 'lucide-react';
import { mockReports } from '@/lib/mock-data';
import { formatDateTime, getSeverityBg } from '@/utils/formatters';
import { useUIStore } from '@/stores/ui-store';
import { getRiskLevel } from '@/utils/formatters';

export default function ReportsPage() {
  const { addToast } = useUIStore();
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    addToast({ title: 'Generating Report', description: 'Creating comprehensive security report...', variant: 'default' });
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setGenerating(false);
    addToast({ title: 'Report Ready', description: 'PDF report has been generated', variant: 'success' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-[var(--sx-text-muted)] text-sm mt-1">Generate and download security reports</p>
        </div>
        <button onClick={handleGenerate} disabled={generating}
          className="btn-sx-primary flex items-center gap-2 text-sm disabled:opacity-50">
          <Plus className="w-4 h-4" /> {generating ? 'Generating...' : 'Generate Report'}
        </button>
      </div>

      {/* Report Cards */}
      <div className="space-y-4">
        {mockReports.map((report, i) => {
          const level = getRiskLevel(report.riskScore);
          return (
            <motion.div key={report.id}
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }} className="card-sx p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--sx-bg-tertiary)] flex items-center justify-center border border-[var(--sx-border)]">
                    <FileText className="w-6 h-6 text-[var(--sx-cyan)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{report.websiteName} — Security Report</h3>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize ${getSeverityBg(level)}`}>
                        {report.type}
                      </span>
                      <span className="text-xs text-[var(--sx-text-muted)] flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {formatDateTime(report.generatedAt)}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--sx-text-secondary)] mt-2 max-w-lg">{report.summary}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-[10px] text-[var(--sx-text-muted)] flex items-center gap-1">
                        <Shield className="w-3 h-3" /> Risk: {report.riskScore}
                      </span>
                      <span className="text-[10px] text-[var(--sx-text-muted)] flex items-center gap-1">
                        <Bug className="w-3 h-3" /> {report.vulnerabilityCount} vulnerabilities
                      </span>
                      <span className="text-[10px] text-[var(--sx-text-muted)] flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> {report.threatCount} threats
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg text-[var(--sx-text-muted)] hover:bg-[var(--sx-bg-tertiary)] hover:text-[var(--sx-text-primary)] transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg text-[var(--sx-text-muted)] hover:bg-[var(--sx-cyan)]/10 hover:text-[var(--sx-cyan)] transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

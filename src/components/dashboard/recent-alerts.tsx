'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { mockAlerts } from '@/lib/mock-data';
import { getSeverityBg, formatRelativeTime } from '@/utils/formatters';
import { AlertTriangle, ShieldAlert, Bug, Wifi } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  'Website Defacement Detected': ShieldAlert,
  'SQL Injection Vulnerability Found': Bug,
  'SSL Certificate Expired': AlertTriangle,
  'Unusual Traffic Pattern': Wifi,
};

export default function RecentAlerts() {
  const recentAlerts = mockAlerts.slice(0, 4);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="card-sx p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">Recent Alerts</h3>
        <span className="text-xs text-[var(--sx-red)] font-medium">
          {mockAlerts.filter(a => a.status === 'new').length} new
        </span>
      </div>

      <div className="space-y-3">
        {recentAlerts.map((alert, index) => {
          const Icon = iconMap[alert.title] || AlertTriangle;
          return (
            <motion.div
              key={alert.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg bg-[var(--sx-bg-tertiary)] border border-[var(--sx-border)]
                hover:border-[var(--sx-border)] hover:bg-[var(--sx-bg-card-hover)] transition-all cursor-pointer"
            >
              <div className={`p-1.5 rounded-md border ${getSeverityBg(alert.severity)}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{alert.title}</p>
                <p className="text-[10px] text-[var(--sx-text-muted)] mt-0.5">{alert.websiteName}</p>
              </div>
              <span className="text-[10px] text-[var(--sx-text-muted)] whitespace-nowrap">
                {formatRelativeTime(alert.createdAt)}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

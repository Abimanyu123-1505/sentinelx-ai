'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Bug, Activity, Clock, CheckCircle } from 'lucide-react';
import { mockDashboardStats } from '@/lib/mock-data';
import { formatRelativeTime } from '@/utils/formatters';

const stats = [
  {
    label: 'Protected Websites',
    value: mockDashboardStats.protectedWebsites,
    icon: Shield,
    color: 'var(--sx-cyan)',
    suffix: '',
  },
  {
    label: 'Live Threats',
    value: mockDashboardStats.liveThreats,
    icon: AlertTriangle,
    color: 'var(--sx-red)',
    suffix: '',
  },
  {
    label: 'Critical Vulns',
    value: mockDashboardStats.criticalVulnerabilities,
    icon: Bug,
    color: 'var(--sx-orange)',
    suffix: '',
  },
  {
    label: 'AI Health Score',
    value: mockDashboardStats.aiHealthScore,
    icon: Activity,
    color: 'var(--sx-green)',
    suffix: '%',
  },
  {
    label: 'Last Scan',
    value: 0,
    icon: Clock,
    color: 'var(--sx-purple)',
    suffix: '',
    isTime: true,
  },
  {
    label: 'Compliance',
    value: mockDashboardStats.complianceScore,
    icon: CheckCircle,
    color: 'var(--sx-cyan)',
    suffix: '%',
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}{suffix}
    </span>
  );
}

export default function StatsCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="card-sx p-4 group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                style={{
                  background: `${stat.color}12`,
                  border: `1px solid ${stat.color}25`,
                }}
              >
                <Icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              {stat.label === 'Live Threats' && stat.value > 0 && (
                <span className="status-dot status-dot-danger" />
              )}
            </div>
            <p className="text-2xl font-bold">
              {stat.isTime ? (
                <span className="text-base">{formatRelativeTime(mockDashboardStats.lastScan)}</span>
              ) : (
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              )}
            </p>
            <p className="text-xs text-[var(--sx-text-muted)] mt-1">{stat.label}</p>
          </motion.div>
        );
      })}
    </div>
  );
}

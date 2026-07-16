'use client';

import React from 'react';
import { motion } from 'framer-motion';
import StatsCards from '@/components/dashboard/stats-cards';
import ThreatChart from '@/components/dashboard/threat-chart';
import RiskGauge from '@/components/dashboard/risk-gauge';
import RecentAlerts from '@/components/dashboard/recent-alerts';
import RiskPieChart from '@/components/dashboard/risk-pie-chart';
import LiveScanner from '@/components/dashboard/live-scanner';

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Security Dashboard</h1>
        <p className="text-[var(--sx-text-muted)] text-sm mt-1">
          Real-time overview of your web security posture
        </p>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <ThreatChart />
        </div>
        <div>
          <RiskGauge />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-1">
          <RiskPieChart />
        </div>
        <div className="lg:col-span-1">
          <RecentAlerts />
        </div>
        <div className="lg:col-span-1">
          <LiveScanner />
        </div>
      </div>
    </motion.div>
  );
}

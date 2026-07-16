'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts';
import { mockThreatTrend } from '@/lib/mock-data';

export default function ThreatChart() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="card-sx p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold">Threat Trend</h3>
          <p className="text-xs text-[var(--sx-text-muted)] mt-1">Last 30 days</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--sx-red)' }} />
            <span className="text-[10px] text-[var(--sx-text-muted)]">Threats</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--sx-green)' }} />
            <span className="text-[10px] text-[var(--sx-text-muted)]">Resolved</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--sx-orange)' }} />
            <span className="text-[10px] text-[var(--sx-text-muted)]">Critical</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={mockThreatTrend}>
          <defs>
            <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff2d55" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#ff2d55" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34c759" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#34c759" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3d" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: '#5a5a6e', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => new Date(v).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
            interval={4}
          />
          <YAxis
            tick={{ fill: '#5a5a6e', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            width={30}
          />
          <Tooltip
            contentStyle={{
              background: '#16161f',
              border: '1px solid #2a2a3d',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#f0f0f5',
            }}
            labelFormatter={(v) => new Date(v).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}
          />
          <Area type="monotone" dataKey="threats" stroke="#ff2d55" fill="url(#threatGrad)" strokeWidth={2} dot={false} />
          <Area type="monotone" dataKey="resolved" stroke="#34c759" fill="url(#resolvedGrad)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="critical" stroke="#ff6b35" strokeWidth={1.5} dot={false} strokeDasharray="4 4" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

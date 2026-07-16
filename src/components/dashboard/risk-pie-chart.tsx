'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { mockRiskDistribution } from '@/lib/mock-data';

export default function RiskPieChart() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="card-sx p-6"
    >
      <h3 className="text-sm font-semibold mb-4">Risk Distribution</h3>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={mockRiskDistribution}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={4}
            dataKey="value"
            strokeWidth={0}
          >
            {mockRiskDistribution.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#16161f',
              border: '1px solid #2a2a3d',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#f0f0f5',
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-2 justify-center">
        {mockRiskDistribution.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
            <span className="text-[10px] text-[var(--sx-text-muted)]">{item.name} ({item.value})</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

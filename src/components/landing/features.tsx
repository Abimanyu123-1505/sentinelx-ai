'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Eye, ShieldCheck, Brain, Radar, Bell, FileBarChart
} from 'lucide-react';

const features = [
  {
    icon: Eye,
    title: 'Visual Defacement Detection',
    description: 'AI-powered screenshot comparison detects unauthorized visual changes, logo replacements, and suspicious banner injections in real-time.',
    color: 'var(--sx-red)',
  },
  {
    icon: ShieldCheck,
    title: 'Vulnerability Scanning',
    description: 'Automated scanning for SQL injection, XSS, open ports, weak SSL, and 50+ vulnerability types using industry-standard tools.',
    color: 'var(--sx-cyan)',
  },
  {
    icon: Brain,
    title: 'AI Risk Engine',
    description: 'Advanced ML algorithms analyze CVSS scores, threat feeds, and behavioral patterns to generate intelligent risk assessments.',
    color: 'var(--sx-purple)',
  },
  {
    icon: Radar,
    title: 'Threat Intelligence',
    description: 'Integrated feeds from VirusTotal, AbuseIPDB, and CISA KEV provide real-time threat context and known exploit detection.',
    color: 'var(--sx-orange)',
  },
  {
    icon: Bell,
    title: 'Multi-Channel Alerts',
    description: 'Instant notifications via Email, Slack, and Telegram with configurable severity thresholds and escalation paths.',
    color: 'var(--sx-yellow)',
  },
  {
    icon: FileBarChart,
    title: 'Automated Reports',
    description: 'Generate professional PDF reports with executive summaries, threat graphs, vulnerability details, and AI recommendations.',
    color: 'var(--sx-green)',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-[var(--sx-cyan)]">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Everything you need to{' '}
            <span className="gradient-text">secure your web presence</span>
          </h2>
          <p className="text-[var(--sx-text-secondary)] mt-4 max-w-2xl mx-auto text-lg">
            A comprehensive suite of AI-powered tools that detect, analyze, and remediate
            security threats before they cause damage.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="card-sx gradient-border p-6 group cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{
                    background: `${feature.color}15`,
                    border: `1px solid ${feature.color}30`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-white transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-[var(--sx-text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

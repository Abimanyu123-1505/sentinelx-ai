'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Scan, AlertTriangle, Brain, Shield } from 'lucide-react';

const steps = [
  {
    icon: Scan,
    title: 'Continuous Monitoring',
    description: 'SentinelX AI scans your websites 24/7, capturing screenshots and analyzing content for any unauthorized changes.',
    color: 'var(--sx-cyan)',
  },
  {
    icon: AlertTriangle,
    title: 'Instant Detection',
    description: 'AI-powered visual comparison and behavioral analysis detect defacement, malware injection, and suspicious modifications within seconds.',
    color: 'var(--sx-red)',
  },
  {
    icon: Brain,
    title: 'Risk Assessment',
    description: 'Our ML engine correlates findings with threat intelligence feeds to provide a comprehensive risk score and attack attribution.',
    color: 'var(--sx-purple)',
  },
  {
    icon: Shield,
    title: 'AI Remediation',
    description: 'Get step-by-step remediation guidance, automated incident reports, and direct integration with your security workflow.',
    color: 'var(--sx-green)',
  },
];

export default function ThreatTimeline() {
  return (
    <section id="how-it-works" className="relative py-32 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-[var(--sx-cyan)]">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            From detection to{' '}
            <span className="gradient-text">remediation in minutes</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--sx-cyan)] via-[var(--sx-red)] to-[var(--sx-purple)] opacity-30" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.title}
                initial={{ x: isEven ? -50 : 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative flex items-center mb-16 last:mb-0 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Connector dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                  <div
                    className="w-4 h-4 rounded-full border-2"
                    style={{
                      borderColor: step.color,
                      background: `${step.color}30`,
                      boxShadow: `0 0 12px ${step.color}40`,
                    }}
                  />
                </div>

                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-5/12 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className={`card-sx p-6 ${isEven ? '' : ''}`}>
                    <div className={`flex items-center gap-3 mb-3 ${isEven ? 'md:justify-end' : ''}`}>
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ background: `${step.color}15`, border: `1px solid ${step.color}30` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: step.color }} />
                      </div>
                      <span className="text-xs font-bold text-[var(--sx-text-muted)] uppercase tracking-wider">
                        Step {index + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-sm text-[var(--sx-text-secondary)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

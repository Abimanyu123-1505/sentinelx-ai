'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    description: 'Perfect for individual developers and small projects.',
    features: [
      'Up to 3 websites',
      'Daily scans',
      'Basic vulnerability detection',
      'Email alerts',
      'Community support',
    ],
    cta: 'Start Free',
    popular: false,
    color: 'var(--sx-text-secondary)',
  },
  {
    name: 'Professional',
    price: '$49',
    period: '/month',
    description: 'For teams that need continuous monitoring and AI insights.',
    features: [
      'Up to 25 websites',
      'Hourly scans',
      'Full vulnerability scanner',
      'Visual defacement detection',
      'AI risk assessment',
      'Slack & email alerts',
      'PDF reports',
      'Priority support',
    ],
    cta: 'Start Trial',
    popular: true,
    color: 'var(--sx-red)',
  },
  {
    name: 'Enterprise',
    price: '$199',
    period: '/month',
    description: 'For organizations with critical web infrastructure.',
    features: [
      'Unlimited websites',
      'Real-time monitoring',
      'Advanced threat intelligence',
      'Custom AI models',
      'API access',
      'Compliance reporting',
      'Dedicated account manager',
      'SLA guarantee',
      'On-premise deployment',
    ],
    cta: 'Contact Sales',
    popular: false,
    color: 'var(--sx-cyan)',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-32 px-4">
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
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Choose your{' '}
            <span className="gradient-text">security level</span>
          </h2>
          <p className="text-[var(--sx-text-secondary)] mt-4 max-w-xl mx-auto">
            Start free and scale as your security needs grow.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className={`
                relative card-sx p-8 flex flex-col
                ${plan.popular ? 'card-glow-red border-[var(--sx-red)]/30 scale-[1.02]' : ''}
              `}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: 'var(--sx-gradient-red)' }}>
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-bold" style={{ color: plan.color }}>{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                {plan.period && <span className="text-[var(--sx-text-muted)]">{plan.period}</span>}
              </div>
              <p className="text-sm text-[var(--sx-text-secondary)] mt-3">{plan.description}</p>

              <div className="my-8 h-px bg-[var(--sx-border)]" />

              <ul className="space-y-3 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" style={{ color: plan.popular ? 'var(--sx-red)' : 'var(--sx-green)' }} />
                    <span className="text-[var(--sx-text-secondary)]">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/signup"
                className={`
                  mt-8 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all
                  ${plan.popular
                    ? 'btn-sx-primary'
                    : 'btn-sx-secondary'
                  }
                `}
              >
                {plan.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

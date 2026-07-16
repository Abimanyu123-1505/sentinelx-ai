import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'SentinelX AI — Intelligent Website Defacement Detection & Vulnerability Assessment',
  description: 'AI-powered platform that continuously monitors websites, detects defacement, identifies vulnerabilities, analyzes suspicious behavior, prioritizes risks, and provides AI-driven remediation.',
  keywords: ['cybersecurity', 'website monitoring', 'defacement detection', 'vulnerability scanner', 'AI security'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

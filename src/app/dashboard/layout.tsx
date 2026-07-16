'use client';

import React from 'react';
import Sidebar from '@/components/common/sidebar';
import Topbar from '@/components/common/topbar';
import ToastContainer from '@/components/common/toast-container';
import ChatAssistant from '@/components/ai/chat-assistant';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-layout">
      <div className="cyber-grid" />
      <Sidebar />
      <Topbar />
      <main className="dashboard-content">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
      <ChatAssistant />
      <ToastContainer />
    </div>
  );
}

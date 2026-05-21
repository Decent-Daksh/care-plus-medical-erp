import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { cn } from '@/utils/cn';
import { useAuthStore } from '@/store/authStore';
import { DemoPasscodeGate } from '@/components/auth/DemoPasscodeGate';

export const AppShell: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const isDemoUnlocked = useAuthStore(s => s.isDemoUnlocked);

  if (!isDemoUnlocked) {
    return <DemoPasscodeGate />;
  }

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={cn(
        "flex-1 flex flex-col transition-all duration-300",
        "p-8"
      )}>
        {/* This Outlet is where your pages (Dashboard, Profile, etc.) will render */}
        <Outlet />
      </main>
    </div>
  );
};
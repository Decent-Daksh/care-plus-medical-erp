// src/pages/dashboard/DashboardRouter.tsx
import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { StudentDashboard } from './StudentDashboard';
import { DeanDashboard } from './DeanDashboard';
import { FacultyDashboard } from './FacultyDashboard';
// ... other imports




export const DashboardRouter: React.FC = () => {
  return (
    <div className="p-8 animate-in fade-in duration-700">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Medical Command Center</h1>
        <p className="text-slate-500 font-medium mt-1">System Overview • Care+ ERP v1.0</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Students', value: '1,248' },
          { label: 'Faculty Strength', value: '156' },
          { label: 'Departments', value: '22' }
        ].map((stat, i) => (
          <div key={i} className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900 mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-8 bg-primary-600 rounded-3xl text-white shadow-xl shadow-primary-900/20 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-white">Good Afternoon, Administrator</h2>
          <p className="mt-2 text-primary-50 text-opacity-90 max-w-md font-medium">
            The academic year 2026-27 schedule is currently active. 
            Curriculum completion for Phase 1 is at 68%.
          </p>
        </div>
        {/* Subtle decorative background element */}
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
      </div>
    </div>
  );
};
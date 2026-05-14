// src/pages/sis/StudentProfile360.tsx
import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Tabs } from '@/components/ui/Tabs';
import { StatCard } from '@/components/ui/StatCard';
import { User, GraduationCap, Clock, Landmark, FileText, Activity } from 'lucide-react';

export const StudentProfile360: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="p-6 border-l-4 border-primary-500">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
            <User size={48} />
          </div>
          <div className="text-center md:text-left flex-1">
            <h1 className="text-2xl font-bold text-neutral-900">Aravind Swamy</h1>
            <p className="text-neutral-500">ID: STU2024001 | Batch: 2024-A | MBBS Phase 1</p>
            <div className="mt-2 flex flex-wrap gap-2 justify-center md:justify-start">
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold">ACTIVE</span>
              <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-bold">HOSTELLER</span>
            </div>
          </div>
        </div>
      </Card>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Attendance" value="88.5%" icon={Clock} trend={{ value: 1.2, isUp: true }} />
        <StatCard title="Current CGPA" value="3.92" icon={GraduationCap} color="emerald" />
        <StatCard title="Clinical Logs" value="42" icon={Activity} color="amber" />
      </div>

      {/* Detail Tabs */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-neutral-200 bg-neutral-50">
          {['Overview', 'Academics', 'Clinical', 'Finance', 'Documents'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === tab.toLowerCase() 
                ? 'border-b-2 border-primary-500 text-primary-600 bg-white' 
                : 'text-neutral-500 hover:text-primary-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section>
                <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4">Personal Details</h3>
                <dl className="space-y-3">
                  <div className="flex justify-between border-b border-neutral-100 pb-2">
                    <dt className="text-neutral-500">Date of Birth</dt>
                    <dd className="font-medium">12 May 2002</dd>
                  </div>
                  <div className="flex justify-between border-b border-neutral-100 pb-2">
                    <dt className="text-neutral-500">Blood Group</dt>
                    <dd className="font-medium text-rose-600">O+ Positive</dd>
                  </div>
                </dl>
              </section>
              <section>
                <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4">Contact Information</h3>
                <dl className="space-y-3">
                  <div className="flex justify-between border-b border-neutral-100 pb-2">
                    <dt className="text-neutral-500">Email</dt>
                    <dd className="font-medium">aravind.s@careplus.edu</dd>
                  </div>
                  <div className="flex justify-between border-b border-neutral-100 pb-2">
                    <dt className="text-neutral-500">Phone</dt>
                    <dd className="font-medium">+91 98765 43210</dd>
                  </div>
                </dl>
              </section>
            </div>
          )}
          {/* Other tab contents will be implemented in subsequent steps */}
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { 
  User, 
  GraduationCap, 
  Clock, 
  Landmark, 
  FileText, 
  Activity,
  Phone,
  Mail,
  Calendar,
  Heart,
  AlertCircle,
  Download,
  Send,
  Edit3,
  Briefcase
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import toast from 'react-hot-toast';

export const StudentProfile360: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const demoStudent = {
    name: 'Priya Sharma',
    id: 'MBBS-2022-0047',
    year: '3rd Year MBBS',
    department: 'General Medicine',
    phone: '+91 98765 43210',
    email: 'priya.sharma@careplus.edu',
    dob: '12 Mar 2001',
    bloodGroup: 'B+',
    cgpa: 3.8,
    attendance: 84,
    feeStatus: 'Partial — ₹45,000 Pending',
    subjects: [
      { name: 'Anatomy', grade: 'A', marks: 88 },
      { name: 'Physiology', grade: 'B+', marks: 74 },
      { name: 'Biochemistry', grade: 'A+', marks: 95 },
      { name: 'Pathology', grade: 'A', marks: 85 },
      { name: 'Community Medicine', grade: 'B', marks: 71 },
    ],
    recentActivity: [
      { date: 'May 15', event: 'Clinical Posting — Cardiology Ward' },
      { date: 'May 12', event: 'Anatomy Internal Exam — Score: 88/100' },
      { date: 'May 08', event: 'Fee Payment Received — ₹25,000' },
    ]
  };

  const handleAction = (actionName: string) => {
    toast.success(`Action completed in demo mode: ${actionName}`);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Hero Section */}
      <Card className="p-6 border-l-4 border-primary-500">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 flex-1">
            <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
              <User size={48} />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold text-slate-900">{demoStudent.name}</h1>
              <p className="text-neutral-500">ID: {demoStudent.id} | {demoStudent.year}</p>
              <div className="mt-2 flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold">ACTIVE</span>
                <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-bold">HOSTELLER</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => handleAction('Edit Profile')} 
              className="inline-flex items-center gap-2 px-4 py-2 border border-neutral-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-neutral-50 transition-colors shadow-sm bg-white"
            >
              <Edit3 size={16} /> Edit Profile
            </button>
            <button 
              onClick={() => handleAction('Download ID Card')} 
              className="inline-flex items-center gap-2 px-4 py-2 border border-neutral-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-neutral-50 transition-colors shadow-sm bg-white"
            >
              <Download size={16} /> Download ID Card
            </button>
            <button 
              onClick={() => handleAction('Send Message')} 
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 rounded-xl text-sm font-semibold text-white hover:bg-primary-700 transition-colors shadow-sm"
            >
              <Send size={16} /> Send Message
            </button>
          </div>
        </div>
      </Card>

      {/* KPI Row using verified StatCard components */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Attendance" value={`${demoStudent.attendance}%`} icon={Clock} />
        <StatCard title="Current CGPA" value={demoStudent.cgpa.toString()} icon={GraduationCap} />
        <StatCard title="Clinical Logs" value="42" icon={Activity} />
      </div>

      {/* Detail Tabs Interface Container */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-neutral-200 bg-neutral-50">
          {['Overview', 'Academics', 'Clinical', 'Finance', 'Documents'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-6 py-4 text-sm font-semibold transition-colors ${
                activeTab === tab.toLowerCase() 
                  ? 'border-b-2 border-primary-500 text-primary-600 bg-white font-bold' 
                  : 'text-neutral-500 hover:text-primary-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section className="space-y-4">
                  <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
                    <User size={16} className="text-primary-500" /> Personal Details
                  </h3>
                  <dl className="space-y-3 bg-neutral-50/50 p-4 rounded-xl border border-neutral-100">
                    <div className="flex justify-between border-b border-neutral-200/60 pb-2 text-sm">
                      <dt className="text-neutral-500 font-medium">Department</dt>
                      <dd className="font-semibold text-slate-800">{demoStudent.department}</dd>
                    </div>
                    <div className="flex justify-between border-b border-neutral-200/60 pb-2 text-sm">
                      <dt className="text-neutral-500 font-medium">Date of Birth</dt>
                      <dd className="font-semibold text-slate-800">{demoStudent.dob}</dd>
                    </div>
                    <div className="flex justify-between pb-1 text-sm">
                      <dt className="text-neutral-500 font-medium">Blood Group</dt>
                      <dd className="font-bold text-rose-600">{demoStudent.bloodGroup}</dd>
                    </div>
                  </dl>
                </section>

                <section className="space-y-4">
                  <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
                    <Phone size={16} className="text-primary-500" /> Contact Information
                  </h3>
                  <dl className="space-y-3 bg-neutral-50/50 p-4 rounded-xl border border-neutral-100">
                    <div className="flex justify-between border-b border-neutral-200/60 pb-2 text-sm">
                      <dt className="text-neutral-500 font-medium">Email</dt>
                      <dd className="font-semibold text-slate-800">{demoStudent.email}</dd>
                    </div>
                    <div className="flex justify-between pb-1 text-sm">
                      <dt className="text-neutral-500 font-medium">Phone</dt>
                      <dd className="font-semibold text-slate-800">{demoStudent.phone}</dd>
                    </div>
                  </dl>
                </section>
              </div>

              {/* Account Notification Box */}
              <div className="p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl text-sm flex items-start gap-3">
                <AlertCircle size={18} className="shrink-0 text-amber-600 mt-0.5" />
                <div>
                  <span className="font-bold">Administrative Ledger Alert:</span>
                  <p className="mt-1 text-xs text-amber-700 font-medium">Current processing indicates: {demoStudent.feeStatus}</p>
                </div>
              </div>

              {/* System Audit Timeline */}
              <section className="space-y-4 pt-2">
                <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
                  <Activity size={16} className="text-primary-500" /> System Activity Audit Log
                </h3>
                <div className="relative border-l border-neutral-200 pl-4 ml-2 space-y-6">
                  {demoStudent.recentActivity.map((activity, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-primary-500 border-2 border-white ring-4 ring-primary-50" />
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">{activity.date}</p>
                      <p className="text-sm font-semibold text-slate-700 mt-0.5">{activity.event}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'academics' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-2">
                <FileText size={18} className="text-primary-500" /> Coursework & Grade Breakdown
              </h3>
              <div className="overflow-x-auto border border-neutral-200 rounded-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 text-xs font-semibold uppercase tracking-wider text-slate-400 bg-neutral-50">
                      <th className="py-3 px-4">Subject Course Block</th>
                      <th className="py-3 px-4 text-center">Marks Earned</th>
                      <th className="py-3 px-4 text-right">Letter Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-sm font-medium">
                    {demoStudent.subjects.map((sub, idx) => (
                      <tr key={idx} className="hover:bg-neutral-50/40 transition-colors text-slate-700">
                        <td className="py-3.5 px-4 font-semibold text-slate-900">{sub.name}</td>
                        <td className="py-3.5 px-4 text-center font-mono">{sub.marks} / 100</td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="inline-block px-2.5 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs font-bold font-mono">
                            {sub.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'clinical' && (
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/60 text-center text-sm font-medium text-slate-500">
              Clinical log historical tracking dashboard interface active under system configuration MBBS Phase III.
            </div>
          )}

          {activeTab === 'finance' && (
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/60 text-center text-sm font-medium text-slate-500">
              Account invoice history and processing options available under system finance modules.
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/60 text-center text-sm font-medium text-slate-500">
              Academic certification files, compliance verifications, and uploaded portfolios.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
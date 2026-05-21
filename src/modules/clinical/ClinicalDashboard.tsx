import React from 'react';
import { Stethoscope, Users, Building2, ClipboardList, TrendingUp, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import toast from 'react-hot-toast';

export const ClinicalDashboard: React.FC = () => {
  const postings = [
    { student: 'Priya Sharma', ward: 'Cardiology', supervisor: 'Dr. Mehta', from: 'May 12', to: 'May 26', status: 'Active' },
    { student: 'Rohit Verma', ward: 'Surgery OT', supervisor: 'Dr. Kapoor', from: 'May 14', to: 'May 28', status: 'Active' },
    { student: 'Ananya Rao', ward: 'Paediatrics', supervisor: 'Dr. Singh', from: 'May 10', to: 'May 24', status: 'Active' },
    { student: 'Karan Patel', ward: 'Orthopaedics', supervisor: 'Dr. Nair', from: 'May 16', to: 'May 30', status: 'Upcoming' },
    { student: 'Sneha Joshi', ward: 'Psychiatry', supervisor: 'Dr. Iyer', from: 'May 19', to: 'Jun 02', status: 'Upcoming' },
  ];

  const caseData = [
    { week: 'W1', cases: 58 }, 
    { week: 'W2', cases: 72 },
    { week: 'W3', cases: 65 }, 
    { week: 'W4', cases: 89 },
    { week: 'W5', cases: 94 }, 
    { week: 'W6', cases: 103 },
  ];

  const competencies = [
    { name: 'History Taking', progress: 90 },
    { name: 'Clinical Examination', progress: 78 },
    { name: 'Procedural Skills', progress: 65 },
    { name: 'Case Presentation', progress: 82 },
    { name: 'Emergency Response', progress: 55 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 text-primary-600 rounded-xl">
            <Stethoscope size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Clinical Training Management</h1>
            <p className="text-sm text-slate-500 font-medium">Coordinate rotations, ward managers, metrics, and logs.</p>
          </div>
        </div>
      </div>

      {/* FIXED: Removed description prop completely to comply with local StatCardProps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Postings" value="142" icon={Users} />
        <StatCard title="Wards Assigned" value="18" icon={Building2} />
        <StatCard title="Cases Logged" value="3,847" icon={ClipboardList} />
        <StatCard title="Avg. Case Score" value="82%" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-lg">Clinical Posting Schedule</h3>
              <button 
                onClick={() => toast.success('Action recorded (Demo Mode)')}
                className="inline-flex items-center gap-1 text-xs font-bold bg-primary-600 text-white px-3 py-2 rounded-xl hover:bg-primary-700 transition-colors shadow-sm"
              >
                <Plus size={14} /> Assign New Posting
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs font-semibold text-slate-400 bg-neutral-50/50 uppercase">
                    <th className="p-3">Student</th>
                    <th className="p-3">Ward Block</th>
                    <th className="p-3">Supervisor</th>
                    <th className="p-3">Period</th>
                    <th className="p-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-medium text-slate-700">
                  {postings.map((p, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50/30 transition-colors">
                      <td className="p-3 font-semibold text-slate-950">{p.student}</td>
                      <td className="p-3">{p.ward}</td>
                      <td className="p-3 text-neutral-500">{p.supervisor}</td>
                      <td className="p-3 text-xs font-mono">{p.from} - {p.to}</td>
                      <td className="p-3 text-right">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${p.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <div className="space-y-8">
          <Card>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-4">Weekly Case Log Volume</h3>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={caseData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="week" stroke="#9ca3af" fontSize={12} tickLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Bar dataKey="cases" fill="#0284c7" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-4">Core Competency Tracker</h3>
              <div className="space-y-4">
                {competencies.map((c, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span>{c.name}</span>
                      <span className="font-mono text-primary-600">{c.progress}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden border border-neutral-200/50">
                      <div className="h-full bg-primary-500 transition-all duration-500" style={{ width: `${c.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
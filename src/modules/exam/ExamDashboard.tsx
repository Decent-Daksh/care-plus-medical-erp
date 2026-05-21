import React from 'react';
import { GraduationCap, CalendarCheck, Users, Ticket, Clock, Download, Plus } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import toast from 'react-hot-toast';

export const ExamDashboard: React.FC = () => {
  const exams = [
    { code: 'MBBS-301', name: 'Pathology Theory', date: 'Jun 12, 2026', time: '10:00 AM', venue: 'Main Hall A', students: 248 },
    { code: 'MBBS-302', name: 'Microbiology Theory', date: 'Jun 14, 2026', time: '10:00 AM', venue: 'Main Hall B', students: 248 },
    { code: 'MBBS-303', name: 'Forensic Medicine', date: 'Jun 16, 2026', time: '02:00 PM', venue: 'Hall C', students: 156 },
    { code: 'MBBS-304', name: 'Pharmacology Practical', date: 'Jun 18, 2026', time: '09:00 AM', venue: 'Lab Block 1', students: 60 },
    { code: 'MBBS-305', name: 'Community Medicine', date: 'Jun 20, 2026', time: '10:00 AM', venue: 'Main Hall A', students: 248 },
    { code: 'MBBS-201', name: 'Anatomy Supplementary', date: 'Jun 25, 2026', time: '10:00 AM', venue: 'Hall D', students: 34 },
  ];

  const resultData = [
    { name: 'Distinction (75+)', value: 42, fill: '#14b8a6' },
    { name: 'First Class (60-74)', value: 98, fill: '#6366f1' },
    { name: 'Pass (50-59)', value: 67, fill: '#f59e0b' },
    { name: 'Fail (<50)', value: 12, fill: '#ef4444' },
  ];

  const seatsGrid = Array.from({ length: 15 }, (_, i) => i < 12);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 text-primary-600 rounded-xl">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Examination Management</h1>
            <p className="text-sm text-slate-500 font-medium">Schedule configurations, hall ticketing systems, and result analysis.</p>
          </div>
        </div>
      </div>

      {/* FIXED: Removed description prop completely to comply with local StatCardProps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Upcoming Exams" value="6" icon={CalendarCheck} />
        <StatCard title="Students Registered" value="1,204" icon={Users} />
        <StatCard title="Hall Tickets Issued" value="1,189" icon={Ticket} />
        <StatCard title="Results Pending" value="2" icon={Clock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900 text-lg">Exam Schedule</h3>
                <button onClick={() => toast.success('Action recorded (Demo Mode)')} className="text-xs bg-primary-600 text-white font-bold px-3 py-2 rounded-xl flex items-center gap-1 shadow-sm hover:bg-primary-700 transition-colors">
                  <Plus size={14} /> Add Exam
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 text-xs font-semibold text-slate-400 bg-neutral-50/50 uppercase">
                      <th className="p-3">Code</th>
                      <th className="p-3">Subject Name</th>
                      <th className="p-3">Date / Time</th>
                      <th className="p-3">Venue</th>
                      <th className="p-3 text-center">Students</th>
                      <th className="p-3 text-right">Ticket</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 font-medium text-slate-700">
                    {exams.map((exam, idx) => (
                      <tr key={idx} className="hover:bg-neutral-50/30 transition-colors">
                        <td className="p-3 font-mono text-xs font-bold text-primary-700">{exam.code}</td>
                        <td className="p-3 font-semibold text-slate-900">{exam.name}</td>
                        <td className="p-3 text-xs">
                          <p className="font-bold text-slate-800">{exam.date}</p>
                          <p className="text-neutral-400 font-mono">{exam.time}</p>
                        </td>
                        <td className="p-3 text-xs text-neutral-500">{exam.venue}</td>
                        <td className="p-3 text-center font-mono text-xs">{exam.students}</td>
                        <td className="p-3 text-right">
                          <button onClick={() => toast.success('Action recorded (Demo Mode)')} className="p-1.5 border border-neutral-200 text-neutral-500 hover:text-primary-600 hover:bg-neutral-50 rounded-lg transition-all">
                            <Download size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-8 lg:col-span-1">
          <Card>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Anatomy Internal Analytics</h3>
              <div className="h-52 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={resultData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={4} dataKey="value">
                      {resultData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600">
                {resultData.map((r, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: r.fill }} />
                    <span className="truncate">{r.name}: {r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Seating Arrangement Matrix</h4>
                  <p className="text-xs text-neutral-400 font-medium mt-0.5">Hall A — Jun 12 Exam: 212/250 seats assigned</p>
                </div>
                <button onClick={() => toast.success('Action recorded (Demo Mode)')} className="text-[11px] font-bold bg-neutral-100 hover:bg-neutral-200 text-slate-700 px-2.5 py-1.5 border border-neutral-200 rounded-lg transition-colors">
                  Generate
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2 bg-neutral-50 p-3 border border-neutral-100 rounded-xl">
                {seatsGrid.map((filled, idx) => (
                  <div key={idx} className={`h-6 rounded-md border transition-colors ${filled ? 'bg-teal-500 border-teal-600 shadow-sm' : 'bg-neutral-200 border-neutral-300'}`} />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
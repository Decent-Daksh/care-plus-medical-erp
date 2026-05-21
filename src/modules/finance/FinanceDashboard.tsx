import React from 'react';
import { Landmark, IndianRupee, AlertTriangle, Award, Users, Mail } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import toast from 'react-hot-toast';

export const FinanceDashboard: React.FC = () => {
  const collectionData = [
    { month: 'Apr', collected: 42, pending: 3.8 },
    { month: 'May', collected: 38, pending: 2.2 },
    { month: 'Jun', collected: 12, pending: 6.8 },
    { month: 'Jul', collected: 21, pending: 4.5 },
    { month: 'Aug', collected: 48, pending: 2.9 },
    { month: 'Sep', collected: 32, pending: 5.1 },
    { month: 'Oct', collected: 29, pending: 3.9 },
    { month: 'Nov', collected: 18, pending: 7.2 },
    { month: 'Dec', collected: 15, pending: 8.3 },
    { month: 'Jan', collected: 41, pending: 2.6 },
    { month: 'Feb', collected: 37, pending: 3.1 },
    { month: 'Mar', collected: 52, pending: 1.8 },
  ];

  const pendingFees = [
    { id: 'MBBS-2022-0047', name: 'Priya Sharma', year: '3rd Year', due: '₹45,000', since: 'Jan 2026' },
    { id: 'MBBS-2023-0112', name: 'Aditya Kumar', year: '2nd Year', due: '₹92,000', since: 'Oct 2025' },
    { id: 'MBBS-2024-0089', name: 'Fatima Sheikh', year: '1st Year', due: '₹38,000', since: 'Mar 2026' },
    { id: 'MBBS-2022-0033', name: 'Harpreet Singh', year: '3rd Year', due: '₹72,000', since: 'Aug 2025' },
    { id: 'MBBS-2021-0019', name: 'Meera Pillai', year: '4th Year', due: '₹18,000', since: 'Apr 2026' },
  ];

  const scholarships = [
    { name: 'Merit Scholarship', seats: 20, filled: 18, amount: '₹50,000/yr', pct: 90 },
    { name: 'SC/ST Scholarship', seats: 30, filled: 28, amount: '₹1,00,000/yr', pct: 93 },
    { name: 'Sports Quota', seats: 5, filled: 3, amount: '₹25,000/yr', pct: 60 },
    { name: 'Minority Scholarship', seats: 15, filled: 11, amount: '₹40,000/yr', pct: 73 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 text-primary-600 rounded-xl">
            <Landmark size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Finance & Fee Management</h1>
            <p className="text-sm text-slate-500 font-medium">Audit institutional cashflows, term tuition receivables, and student grants.</p>
          </div>
        </div>
      </div>

      {/* FIXED: Removed description prop completely to comply with local StatCardProps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Collected (FY26)" value="₹4.2 Cr" icon={IndianRupee} />
        <StatCard title="Pending Dues" value="₹28.4 L" icon={AlertTriangle} />
        <StatCard title="Scholarships Disbursed" value="₹12.1 L" icon={Award} />
        <StatCard title="Students with Dues" value="87" icon={Users} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-4">Fee Collection Trends (in Lakhs)</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={collectionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={11} tickLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}L`} />
                    <Tooltip formatter={(value) => [`₹${value} Lakhs`]} />
                    <Area type="monotone" dataKey="collected" stroke="#14b8a6" fillOpacity={0.1} fill="#14b8a6" strokeWidth={2} name="Collected" />
                    <Area type="monotone" dataKey="pending" stroke="#f43f5e" fillOpacity={0.05} fill="#f43f5e" strokeWidth={2} name="Pending" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-4">Outstanding Accounts Receivable</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 text-xs font-semibold text-slate-400 bg-neutral-50/50 uppercase">
                      <th className="p-3">Student Registration</th>
                      <th className="p-3">Year Group</th>
                      <th className="p-3 text-right">Dues Pending</th>
                      <th className="p-3 text-center">Aging Period</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 font-medium text-slate-700">
                    {pendingFees.map((student, idx) => (
                      <tr key={idx} className="hover:bg-neutral-50/30 transition-colors">
                        <td className="p-3">
                          <p className="font-bold text-slate-900">{student.name}</p>
                          <p className="text-xs text-neutral-400 font-mono">{student.id}</p>
                        </td>
                        <td className="p-3 text-xs text-neutral-500">{student.year}</td>
                        <td className="p-3 text-right font-mono font-bold text-rose-600">{student.due}</td>
                        <td className="p-3 text-center text-xs font-mono">{student.since}</td>
                        <td className="p-3 text-right">
                          <button 
                            onClick={() => toast.success('Action recorded (Demo Mode)')}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 border border-neutral-200 px-2.5 py-1.5 rounded-lg hover:bg-primary-50 transition-colors shadow-sm"
                          >
                            <Mail size={12} /> Remind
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

        <div className="lg:col-span-1 space-y-8">
          <Card>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-4">Operational Allocation Breakdown</h3>
              <div className="h-52 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[
                    { name: 'Tuition', value: 72 },
                    { name: 'Hostel', value: 12 },
                    { name: 'Lab/Lib', value: 10 },
                    { name: 'Transport', value: 6 }
                  ]}>
                    <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} tickLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Area type="monotone" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 text-center text-xs text-neutral-400 font-semibold">
                Allocation Percentages: Tuition (72%), Hostel (12%), Labs (10%), Transport (6%)
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900 text-lg">Grants & Scholarship Modules</h3>
                <button onClick={() => toast.success('Action recorded (Demo Mode)')} className="text-[11px] font-bold bg-primary-600 text-white px-2.5 py-1.5 rounded-lg hover:bg-primary-700 transition-colors">
                  Apply Scheme
                </button>
              </div>
              <div className="space-y-4">
                {scholarships.map((s, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800">{s.name}</span>
                      <span className="font-mono text-neutral-400">{s.filled}/{s.seats} Seats</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden border border-neutral-200/40">
                      <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${s.pct}%` }} />
                    </div>
                    <p className="text-[10px] text-emerald-600 font-mono font-bold">{s.amount}</p>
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
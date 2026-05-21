import React, { useState } from 'react';
import { Briefcase, Users, CalendarOff, UserPlus, Clock, Pencil, Check, X, FileText } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import toast from 'react-hot-toast';

export const HRDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'directory' | 'leaves' | 'payroll'>('directory');

  const faculty = [
    { name: 'Dr. Arjun Mehta', dept: 'Anatomy', designation: 'Professor & HOD', qual: 'MD, PhD', exp: '22 yrs', status: 'Active' },
    { name: 'Dr. Leela Nair', dept: 'Physiology', designation: 'Associate Professor', qual: 'MD', exp: '14 yrs', status: 'Active' },
    { name: 'Dr. Sameer Kapoor', dept: 'Surgery', designation: 'Professor', qual: 'MS, MCh', exp: '18 yrs', status: 'Active' },
    { name: 'Dr. Preethi Iyer', dept: 'Psychiatry', designation: 'Assistant Professor', qual: 'MD, DPM', exp: '7 yrs', status: 'Active' },
    { name: 'Dr. Rajiv Bose', dept: 'Radiology', designation: 'Associate Professor', qual: 'MD, DNB', exp: '11 yrs', status: 'On Leave' },
    { name: 'Dr. Sunita Rao', dept: 'Biochemistry', designation: 'Assistant Professor', qual: 'PhD', exp: '5 yrs', status: 'Active' },
  ];

  const leaves = [
    { faculty: 'Dr. Rajiv Bose', type: 'Medical Leave', from: 'May 14', to: 'May 28', days: 14, status: 'Approved' },
    { faculty: 'Dr. Sunita Rao', type: 'Casual Leave', from: 'May 22', to: 'May 23', days: 2, status: 'Pending' },
    { faculty: 'Dr. Kiran Das', type: 'Earned Leave', from: 'Jun 01', to: 'Jun 07', days: 7, status: 'Pending' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 text-primary-600 rounded-xl">
            <Briefcase size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">HR & Faculty Management</h1>
            <p className="text-sm text-slate-500 font-medium">Supervise employment files, rosters, and salary registries.</p>
          </div>
        </div>
      </div>

      {/* FIXED: Removed description prop completely to comply with local StatCardProps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Faculty" value="156" icon={Users} />
        <StatCard title="On Leave Today" value="8" icon={CalendarOff} />
        <StatCard title="Open Positions" value="5" icon={UserPlus} />
        <StatCard title="Avg. Workload" value="18 hrs/wk" icon={Clock} />
      </div>

      <div className="border-b border-neutral-200 flex gap-4">
        {(['directory', 'leaves', 'payroll'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-semibold border-b-2 transition-all px-2 ${activeTab === tab ? 'border-primary-600 text-primary-600 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {tab === 'directory' ? 'Faculty Directory' : tab === 'leaves' ? 'Leave Management' : 'Payroll Summary'}
          </button>
        ))}
      </div>

      {activeTab === 'directory' && (
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-lg">Staff Directory</h3>
              <button onClick={() => toast.success('Action recorded (Demo Mode)')} className="text-xs bg-primary-600 text-white font-bold px-3 py-2 rounded-xl shadow-sm hover:bg-primary-700 transition-colors">
                Add Faculty
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs font-semibold uppercase text-slate-400 bg-neutral-50/50">
                    <th className="p-3">Name</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Designation</th>
                    <th className="p-3">Qualification</th>
                    <th className="p-3">Experience</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-medium text-slate-700">
                  {faculty.map((f, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50/30 transition-colors">
                      <td className="p-3 font-bold text-slate-900">{f.name}</td>
                      <td className="p-3">{f.dept}</td>
                      <td className="p-3 text-neutral-500">{f.designation}</td>
                      <td className="p-3 font-mono text-xs">{f.qual}</td>
                      <td className="p-3 text-xs">{f.exp}</td>
                      <td className="p-3">
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${f.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                          {f.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button onClick={() => toast('Action recorded (Demo Mode)')} className="p-1 border border-neutral-200 text-neutral-500 hover:text-primary-600 rounded hover:bg-neutral-50 transition-all">
                          <Pencil size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'leaves' && (
        <Card>
          <div className="p-6">
            <h3 className="font-bold text-slate-900 text-lg mb-4">Pending Leave Requests</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs font-semibold text-slate-400 bg-neutral-50/50 uppercase">
                    <th className="p-3">Faculty</th>
                    <th className="p-3">Leave Category</th>
                    <th className="p-3">Duration</th>
                    <th className="p-3 text-center">Net Days</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-medium text-slate-700">
                  {leaves.map((l, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50/30 transition-colors">
                      <td className="p-3 font-semibold text-slate-900">{l.faculty}</td>
                      <td className="p-3 text-neutral-500">{l.type}</td>
                      <td className="p-3 text-xs font-mono">{l.from} - {l.to}</td>
                      <td className="p-3 text-center font-mono">{l.days}</td>
                      <td className="p-3">
                        <span className={`text-xs px-2 py-0.5 rounded font-bold ${l.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                          {l.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        {l.status === 'Pending' && (
                          <>
                            <button onClick={() => toast.success('Action recorded (Demo Mode)')} className="p-1 border border-neutral-200 text-emerald-600 hover:bg-emerald-50 rounded">
                              <Check size={14} />
                            </button>
                            <button onClick={() => toast.error('Action recorded (Demo Mode)')} className="p-1 border border-neutral-200 text-rose-600 hover:bg-rose-50 rounded">
                              <X size={14} />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'payroll' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-neutral-50 border border-neutral-200 p-5 rounded-xl">
            <div><p className="text-xs text-neutral-400 font-semibold uppercase">Billing Period</p><p className="text-lg font-bold text-slate-900">May 2026</p></div>
            <div><p className="text-xs text-neutral-400 font-semibold uppercase">Total Salary Disbursed</p><p className="text-lg font-bold text-slate-900">₹38,40,000</p></div>
            <div><p className="text-xs text-neutral-400 font-semibold uppercase">Faculty Processed</p><p className="text-lg font-bold text-slate-900">148 / 156</p></div>
            <div><p className="text-xs text-neutral-400 font-semibold uppercase">Next Payroll Date</p><p className="text-lg font-bold text-slate-900">Jun 01, 2026</p></div>
          </div>
          <Card>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-4">Salary Ledger Breakdown</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 text-xs font-semibold text-slate-400 bg-neutral-50/50 uppercase">
                      <th className="p-3">Staff Profile</th>
                      <th className="p-3">Designation</th>
                      <th className="p-3 text-right">Gross Pay</th>
                      <th className="p-3 text-right">Deductions</th>
                      <th className="p-3 text-right">Net Take-Home</th>
                      <th className="p-3 text-right">Payslip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 font-medium text-slate-700 font-mono text-xs">
                    {[
                      { name: 'Dr. Arjun Mehta', desc: 'Professor & HOD', gross: '₹2,10,000', ded: '₹18,500', net: '₹1,91,500' },
                      { name: 'Dr. Leela Nair', desc: 'Associate Professor', gross: '₹1,65,000', ded: '₹14,200', net: '₹1,50,800' },
                      { name: 'Dr. Sameer Kapoor', desc: 'Professor', gross: '₹1,95,000', ded: '₹16,800', net: '₹1,78,200' },
                      { name: 'Dr. Preethi Iyer', desc: 'Assistant Professor', gross: '₹1,20,000', ded: '₹9,500', net: '₹1,10,500' },
                      { name: 'Dr. Sunita Rao', desc: 'Assistant Professor', gross: '₹1,15,000', ded: '₹9,100', net: '₹1,05,900' },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-neutral-50/30 transition-colors">
                        <td className="p-3 font-sans font-bold text-slate-900 text-sm">{row.name}</td>
                        <td className="p-3 font-sans text-neutral-500 text-sm">{row.desc}</td>
                        <td className="p-3 text-right text-slate-700">{row.gross}</td>
                        <td className="p-3 text-right text-rose-600">{row.ded}</td>
                        <td className="p-3 text-right font-bold text-slate-900">{row.net}</td>
                        <td className="p-3 text-right font-sans">
                          <button onClick={() => toast.success('Action recorded (Demo Mode)')} className="text-xs text-primary-600 hover:underline inline-flex items-center gap-1">
                            <FileText size={12} /> Generate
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
      )}
    </div>
  );
};
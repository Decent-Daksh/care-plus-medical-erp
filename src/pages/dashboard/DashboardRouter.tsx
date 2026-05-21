import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Briefcase, 
  Building2, 
  ClipboardList, 
  Layers, 
  Calendar, 
  BookOpen, 
  Stethoscope, 
  GraduationCap, 
  Landmark 
} from 'lucide-react';

export const DashboardRouter: React.FC = () => {
  const demoStats = [
    { label: 'Total Students', value: '1,248', sub: '↑ 48 this semester', icon: Users },
    { label: 'Faculty Strength', value: '156', sub: '12 departments', icon: Briefcase },
    { label: 'Departments', value: '22', sub: 'Across 3 campuses', icon: Building2 },
    { label: 'Pending Admissions', value: '34', sub: '8 require review', icon: ClipboardList },
    { label: 'Active Courses', value: '187', sub: 'Phase I–III', icon: Layers },
    { label: 'Exam Scheduled', value: '6', sub: 'Next: Jun 12, 2026', icon: Calendar },
  ];

  const quickLinks = [
    { label: 'Student Profile', path: '/sis/profile', icon: Users },
    { label: 'Curriculum', path: '/academic', icon: BookOpen },
    { label: 'Clinical Training', path: '/clinical', icon: Stethoscope },
    { label: 'Examinations', path: '/exam', icon: GraduationCap },
    { label: 'Finance & Fees', path: '/finance', icon: Landmark },
    { label: 'HR & Faculty', path: '/hr', icon: Briefcase },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Medical Command Center</h1>
        <p className="text-slate-500 font-medium mt-1">System Overview • Care+ ERP v1.0</p>
      </header>

      {/* Expanded Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {demoStats.map((stat, i) => (
          <div key={i} className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500 font-medium">{stat.sub}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl text-primary-500">
              <stat.icon size={20} className="text-primary-500" />
            </div>
          </div>
        ))}
      </div>

      {/* Hero Announcement Banner */}
      <div className="p-8 bg-primary-600 rounded-3xl text-white shadow-xl shadow-primary-900/20 relative overflow-hidden">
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

      {/* Quick Links Section */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Layers size={18} className="text-primary-500" />
          Quick Navigation Hub
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((link, idx) => (
            <Link
              key={idx}
              to={link.path}
              className="flex flex-col items-center justify-center p-4 border border-neutral-200 rounded-xl hover:border-primary-500 hover:shadow-sm transition-all text-center group bg-white"
            >
              <div className="p-3 rounded-xl mb-3 bg-slate-50 text-slate-700 group-hover:bg-primary-50 group-hover:text-primary-600 group-hover:scale-105 transition-all">
                <link.icon size={20} />
              </div>
              <span className="text-sm font-semibold text-slate-700 group-hover:text-primary-600 transition-colors">
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
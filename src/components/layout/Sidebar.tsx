import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { 
  LayoutDashboard, Users, BookOpen, Stethoscope, 
  Briefcase, GraduationCap, Landmark, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { cn } from '../../utils/cn';

const menuGroups = [
  { group: 'OVERVIEW', items: [{ name: 'Dashboard', icon: LayoutDashboard, key: 'dashboard', path: '/' }] },
  { 
    group: 'ACADEMICS', 
    items: [
      { name: 'Student (SIS)', icon: Users, key: 'sis', path: '/sis/profile' },
      { name: 'Curriculum', icon: BookOpen, key: 'academic', path: '/academic' },
      { name: 'Clinical Training', icon: Stethoscope, key: 'clinical', path: '/clinical' },
    ] 
  },
  {
    group: 'ADMINISTRATION',
    items: [
      { name: 'HR & Faculty', icon: Briefcase, key: 'hr', path: '/hr' },
      { name: 'Examination', icon: GraduationCap, key: 'exam', path: '/exam' },
      { name: 'Finance & Fees', icon: Landmark, key: 'finance', path: '/finance' },
    ]
  }
];

export const Sidebar: React.FC<{ collapsed: boolean, setCollapsed: (v: boolean) => void }> = ({ collapsed, setCollapsed }) => {
  const { user, hasPermission } = useAuthStore();
  const location = useLocation();

  return (
    <aside className={cn(
      "bg-primary-900 text-white transition-all duration-300 flex flex-col h-screen sticky top-0",
      collapsed ? "w-20" : "w-64"
    )}>
      <div className="p-6 flex items-center justify-between">
        {!collapsed && <span className="text-xl font-black tracking-tighter text-white">CARE+ ERP</span>}
        <button 
          onClick={() => setCollapsed(!collapsed)} 
          className="p-1.5 hover:bg-primary-800 rounded-lg transition-colors text-primary-200"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-8 overflow-y-auto py-4 no-scrollbar">
        {menuGroups.map((group) => (
          <div key={group.group}>
            {!collapsed && (
              <p className="text-[10px] font-bold text-primary-400 mb-4 px-2 tracking-[0.2em] uppercase">
                {group.group}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                if (item.key !== 'dashboard' && !hasPermission(item.key as any, 'view')) return null;
                const isActive = location.pathname === item.path;

                return (
                  <li key={item.name}>
                    <Link 
                      to={item.path} 
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-xl transition-all duration-200",
                        isActive 
                          ? "bg-primary-700 text-white shadow-lg" 
                          : "text-primary-100 hover:bg-primary-800 hover:text-white"
                      )}
                    >
                      <item.icon size={20} className={cn(isActive ? "text-white" : "text-primary-300")} />
                      {!collapsed && <span className="text-sm font-semibold">{item.name}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      
      <div className="p-4 border-t border-primary-800 bg-primary-950/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 rounded-full bg-primary-600 flex items-center justify-center font-bold text-white border border-primary-500 shadow-sm">
            {user?.name.charAt(0)}
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate text-white">{user?.name}</p>
              <p className="text-[10px] text-primary-400 uppercase font-bold tracking-tight">
                {user?.activeRole.replace('_', ' ')}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
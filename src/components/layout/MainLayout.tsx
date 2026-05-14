import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Stethoscope, 
  GraduationCap, 
  Settings, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed: boolean;
  onClick: () => void;
}

const SidebarItem = ({ icon, label, active, collapsed, onClick }: SidebarItemProps) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
      active 
        ? 'bg-teal-600 text-white shadow-lg shadow-teal-200' 
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
    }`}
  >
    <span className="shrink-0">{icon}</span>
    {!collapsed && <span className="font-semibold text-sm">{label}</span>}
  </button>
);

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('Academic');

  const menuItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Academic', icon: <BookOpen size={20} /> },
    { label: 'Clinical', icon: <Stethoscope size={20} /> },
    { label: 'Performance', icon: <GraduationCap size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-slate-200 transition-all duration-300 flex flex-col ${
        collapsed ? 'w-20' : 'w-64'
      }`}>
        <div className="p-6 flex items-center justify-between">
          {!collapsed && <span className="text-xl font-black text-teal-600 tracking-tighter">CARE+</span>}
          <button onClick={() => setCollapsed(!collapsed)} className="p-1 hover:bg-slate-100 rounded">
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-2">
          {menuItems.map((item) => (
            <SidebarItem 
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={activeTab === item.label}
              collapsed={collapsed}
              onClick={() => setActiveTab(item.label)}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <SidebarItem 
            icon={<Settings size={20} />} 
            label="Settings" 
            collapsed={collapsed} 
            onClick={() => {}}
          />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-screen">
        <div className="max-w-screen-2xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
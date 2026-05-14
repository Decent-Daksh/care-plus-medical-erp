import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: 'primary' | 'emerald' | 'amber' | 'rose';
  trend?: { value: number; isUp: boolean };
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color = 'primary', trend }) => (
  <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={cn("p-2 rounded-lg bg-opacity-10", 
        color === 'primary' ? 'text-primary-600 bg-primary-600' :
        color === 'emerald' ? 'text-emerald-600 bg-emerald-600' :
        color === 'amber' ? 'text-amber-600 bg-amber-600' : 'text-rose-600 bg-rose-600'
      )}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className={cn("text-xs font-bold px-2 py-1 rounded-full", 
          trend.isUp ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700")}>
          {trend.isUp ? '+' : '-'}{trend.value}%
        </span>
      )}
    </div>
    <p className="text-neutral-500 text-sm font-medium">{title}</p>
    <p className="text-2xl font-bold text-neutral-900 mt-1">{value}</p>
  </div>
);
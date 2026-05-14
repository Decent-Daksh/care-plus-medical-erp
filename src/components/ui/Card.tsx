import React from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, className, ...props }) => (
  <div className={cn("bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden", className)} {...props}>
    {title && <div className="px-6 py-4 border-b border-neutral-100 font-semibold text-neutral-800">{title}</div>}
    <div className="p-6">{children}</div>
  </div>
);
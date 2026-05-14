import React from 'react';
import { Award, BarChart3, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const Gradebook: React.FC = () => {
  const grades = [
    { subject: 'Anatomy', internal: 82, practical: 78, total: 80, status: 'Pass' },
    { subject: 'Physiology', internal: 75, practical: 88, total: 81, status: 'Pass' },
    { subject: 'Biochemistry', internal: 68, practical: 72, total: 70, status: 'Pass' },
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Award className="text-amber-500" /> Academic Gradebook
        </h3>
        <button className="text-blue-600 text-sm font-semibold hover:underline">Download Report</button>
      </div>

      <div className="space-y-4">
        {grades.map((grade, idx) => (
          <div key={idx} className="group cursor-pointer bg-white border border-slate-200 p-4 rounded-xl hover:border-blue-400 transition-all">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-bold text-slate-700">{grade.subject}</h4>
                <div className="flex gap-4 mt-1 text-xs text-slate-500">
                  <span>IA: {grade.internal}%</span>
                  <span>Practical: {grade.practical}%</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-lg font-bold text-slate-900">{grade.total}%</div>
                  <div className="text-[10px] uppercase font-bold text-green-600">{grade.status}</div>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-500" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default Gradebook;
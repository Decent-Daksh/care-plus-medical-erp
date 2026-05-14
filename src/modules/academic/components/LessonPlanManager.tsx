import React from 'react';
import { CheckCircle, FileText, Upload, Link } from 'lucide-react';

const LessonPlanManager: React.FC = () => {
  const topics = [
    { id: 1, name: 'Introduction to Neuroanatomy', status: 'Completed', progress: 100 },
    { id: 2, name: 'The Spinal Cord & Pathways', status: 'In Progress', progress: 65 },
    { id: 3, name: 'Cranial Nerves', status: 'Pending', progress: 0 },
  ];

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-end">
        <h2 className="text-xl font-bold text-slate-800">Syllabus Tracker</h2>
        <button className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <Upload size={16} /> Upload Resources
        </button>
      </div>

      {topics.map((topic) => (
        <div key={topic.id} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
          <div className={`p-2 rounded-full ${topic.progress === 100 ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
            <CheckCircle size={20} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between mb-1">
              <span className="font-medium text-slate-700">{topic.name}</span>
              <span className="text-xs font-semibold text-slate-500">{topic.progress}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${topic.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                style={{ width: `${topic.progress}%` }}
              ></div>
            </div>
          </div>
          <div className="flex gap-2">
            <button title="View Notes" className="p-2 text-slate-400 hover:text-teal-600 transition-colors">
              <FileText size={18} />
            </button>
            <button title="External Links" className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Link size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LessonPlanManager;
import React from 'react';
import Gradebook from './components/Gradebook';
import AttendanceTracker from './components/AttendanceTracker';
import { BookOpen, FileText, Video } from 'lucide-react';

const LMSDashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Student Learning Portal</h1>
          <p className="text-slate-500">Track your performance and course materials.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Gradebook />
          
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 p-6 bg-blue-50 text-blue-700 rounded-2xl hover:bg-blue-100 transition-colors">
              <BookOpen /> <span className="font-bold">E-Library</span>
            </button>
            <button className="flex items-center justify-center gap-3 p-6 bg-purple-50 text-purple-700 rounded-2xl hover:bg-purple-100 transition-colors">
              <Video /> <span className="font-bold">Recorded Lectures</span>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <AttendanceTracker />
          <div className="p-6 bg-white border border-slate-200 rounded-2xl">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <FileText className="text-slate-400" size={18} /> Upcoming Assignments
            </h4>
            <div className="text-sm text-slate-500 space-y-3">
              <p className="pb-2 border-b border-slate-100">Histology Record Submission <br/><span className="text-rose-500 text-xs">Due Tomorrow</span></p>
              <p>Biochemistry Lab Report <br/><span className="text-slate-400 text-xs">Due in 4 days</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LMSDashboard;
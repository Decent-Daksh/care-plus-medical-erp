import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Plus, BookOpen, Clock, Activity, Save } from 'lucide-react';

// Types for Curriculum Structure
interface Subject {
  id: string;
  name: string;
  credits: number;
  lectureHours: number;
  clinicalHours: number; // Integration with Module 3 [cite: 105]
}

interface AcademicYear {
  year: number;
  subjects: Subject[];
}

const CurriculumBuilder: React.FC = () => {
  const [curriculum, setCurriculum] = useState<AcademicYear[]>([
    { year: 1, subjects: [{ id: '1', name: 'Human Anatomy', credits: 4, lectureHours: 120, clinicalHours: 0 }] }
  ]);

  const addSubject = (yearIndex: number) => {
    const newCurriculum = [...curriculum];
    newCurriculum[yearIndex].subjects.push({
      id: Math.random().toString(),
      name: '',
      credits: 0,
      lectureHours: 0,
      clinicalHours: 0
    });
    setCurriculum(newCurriculum);
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Curriculum Builder</h1>
          <p className="text-slate-500">Define academic milestones and clinical integration [cite: 101]</p>
        </div>
        <button className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
          <Save size={18} /> Save Master Plan
        </button>
      </header>

      <div className="grid gap-6">
        {curriculum.map((year, idx) => (
          <Card key={year.year} className="p-4 border-l-4 border-teal-500">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <BookOpen className="text-teal-600" size={20} />
                Year {year.year} Curriculum
              </h2>
              <button 
                onClick={() => addSubject(idx)}
                className="text-sm flex items-center gap-1 text-teal-600 hover:underline"
              >
                <Plus size={16} /> Add Subject
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-600 uppercase text-xs">
                  <tr>
                    <th className="p-3">Subject Name</th>
                    <th className="p-3">Credits</th>
                    <th className="p-3">Theory (Hrs)</th>
                    <th className="p-3">Clinical (Hrs) [cite: 105]</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {year.subjects.map((subject) => (
                    <tr key={subject.id}>
                      <td className="p-3">
                        <input 
                          type="text" 
                          placeholder="e.g. Physiology"
                          className="w-full bg-transparent border-none focus:ring-0 text-slate-700"
                        />
                      </td>
                      <td className="p-3"><Clock size={14} className="inline mr-2 text-slate-400"/> {subject.credits}</td>
                      <td className="p-3">{subject.lectureHours}h</td>
                      <td className="p-3">
                        <span className="flex items-center gap-1 text-teal-600">
                          <Activity size={14} /> {subject.clinicalHours}h
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CurriculumBuilder;
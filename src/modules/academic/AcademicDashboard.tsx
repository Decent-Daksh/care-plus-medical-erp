import React from 'react';
import CurriculumBuilder from './components/CurriculumBuilder';
import TimetableEngine from './components/TimetableEngine';
import LessonPlanManager from './components/LessonPlanManager';

const AcademicDashboard: React.FC = () => {
  return (
    <div className="space-y-10 max-w-7xl mx-auto py-8">
      <section>
        <CurriculumBuilder />
      </section>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <TimetableEngine />
        </div>
        <div>
          <LessonPlanManager />
        </div>
      </div>
    </div>
  );
};

export default AcademicDashboard;
import React from 'react';
import { Calendar, Clock, MapPin, User } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface TimeSlot {
  time: string;
  subject: string;
  faculty: string;
  location: string;
  type: 'Lecture' | 'Clinical' | 'Lab';
}

const TimetableEngine: React.FC = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  
  // Example data structure for a single day
  const dailySchedule: TimeSlot[] = [
    { time: '09:00 - 10:00', subject: 'Anatomy', faculty: 'Dr. Smith', location: 'LT-1', type: 'Lecture' },
    { time: '10:00 - 13:00', subject: 'Clinical Rotation', faculty: 'Dr. House', location: 'General Ward', type: 'Clinical' },
  ];

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Calendar className="text-blue-600" /> Weekly Master Schedule
        </h2>
        <div className="flex gap-2">
          <select className="border rounded-md px-3 py-1 text-sm">
            <option>MBBS Phase 1</option>
            <option>MBBS Phase 2</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        {days.map((day) => (
          <div key={day} className="space-y-3">
            <div className="bg-slate-100 p-2 text-center font-bold text-slate-600 rounded-md text-sm">
              {day}
            </div>
            {dailySchedule.map((slot, i) => (
              <div key={i} className={`p-3 rounded-lg border-l-4 text-xs ${
                slot.type === 'Clinical' ? 'bg-amber-50 border-amber-400' : 'bg-blue-50 border-blue-400'
              }`}>
                <div className="font-bold text-slate-800">{slot.subject}</div>
                <div className="flex items-center gap-1 mt-1 text-slate-500">
                  <Clock size={10} /> {slot.time}
                </div>
                <div className="flex items-center gap-1 text-slate-500">
                  <User size={10} /> {slot.faculty}
                </div>
                <div className="flex items-center gap-1 text-slate-500">
                  <MapPin size={10} /> {slot.location}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimetableEngine;
// src/pages/sis/AdmissionsPortal.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card } from '@/components/ui/Card';

const admissionSchema = z.object({
  fullName: z.string().min(3, "Name is required"),
  neetRoll: z.string().min(5, "Valid NEET Roll Number required"),
  neetRank: z.number().positive(),
  category: z.enum(['General', 'OBC', 'SC', 'ST', 'EWS']),
});

export const AdmissionsPortal: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(admissionSchema)
  });

  const onSubmit = (data: any) => {
    console.log("Processing Admission:", data);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-neutral-900">New Student Admission</h1>
        <span className="text-neutral-500 italic text-sm">Academic Year 2026-27</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-700">Full Name (As per Certificates)</label>
              <input 
                {...register('fullName')}
                className="w-full border border-neutral-300 rounded-lg p-2 focus:ring-2 focus:ring-primary-500 outline-none"
              />
              {errors.fullName && <p className="text-xs text-danger italic">{errors.fullName.message as string}</p>}
            </div>
            {/* Add more fields here */}
          </div>
        </Card>
        
        <div className="flex justify-end gap-4">
          <button type="button" className="px-6 py-2 border border-neutral-300 rounded-lg text-neutral-600 hover:bg-neutral-50">Save Draft</button>
          <button type="submit" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-bold">Complete Registration</button>
        </div>
      </form>
    </div>
  );
};
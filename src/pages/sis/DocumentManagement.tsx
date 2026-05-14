// src/pages/sis/DocumentManagement.tsx
import React from 'react';
import { Card } from '@/components/ui/Card';
import { FileText, Download, Trash2, ShieldCheck } from 'lucide-react';

export const DocumentManagement: React.FC = () => {
  const docs = [
    { name: 'NEET_Score_Card.pdf', type: 'Certificate', date: '2026-05-10', size: '1.2 MB' },
    { name: 'Identity_Proof_Aadhar.pdf', type: 'ID Proof', date: '2026-05-12', size: '800 KB' },
    { name: 'MBBS_First_Year_Marksheet.pdf', type: 'Academic', date: '2026-05-14', size: '2.5 MB' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-neutral-900">Document Vault</h1>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
          Upload Document
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {docs.map((doc, i) => (
          <Card key={i} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                <FileText size={24} />
              </div>
              <div className="flex gap-2">
                <button className="p-1 text-neutral-400 hover:text-primary-600"><Download size={18} /></button>
                <button className="p-1 text-neutral-400 hover:text-rose-600"><Trash2 size={18} /></button>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-semibold text-neutral-900 truncate">{doc.name}</h3>
              <p className="text-xs text-neutral-500 mt-1">{doc.type} • {doc.size}</p>
            </div>
            <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center gap-2 text-xs text-emerald-600 font-medium">
              <ShieldCheck size={14} /> Verified by Registrar
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
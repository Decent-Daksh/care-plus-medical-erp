import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layout & Core
import { AppShell } from './components/layout/AppShell';
import { DashboardRouter } from './pages/dashboard/DashboardRouter';

// SIS (Module 1)
import { StudentProfile360 } from './pages/sis/StudentProfile360';
import { AdmissionsPortal } from './pages/sis/AdmissionsPortal';

// Academic (Module 2)
import AcademicDashboard from './modules/academic/AcademicDashboard';

// LMS (Module 4 placeholder)
import LMSDashboard from './modules/lms/LMSDashboard';

// New Modules (Task 5)
import {ClinicalDashboard} from './modules/clinical/ClinicalDashboard';
import {HRDashboard} from './modules/hr/HRDashboard';
import {ExamDashboard} from './modules/exam/ExamDashboard';
import {FinanceDashboard} from './modules/finance/FinanceDashboard';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route element={<AppShell />}>
          {/* Main Dashboard / Home */}
          <Route path="/" element={<DashboardRouter />} />

          {/* SIS - Student Information System (Module 1) */}
          <Route path="/sis/profile" element={<StudentProfile360 />} />
          <Route path="/sis/admission" element={<AdmissionsPortal />} />

          {/* Academic Management (Module 2) */}
          <Route path="/academic" element={<AcademicDashboard />} />

          {/* Learning Management (Module 4) */}
          <Route path="/lms" element={<LMSDashboard />} />

          {/* Clinical Training (Module 3) */}
          <Route path="/clinical" element={<ClinicalDashboard />} /> 
          
          {/* HR & Faculty */}
          <Route path="/hr" element={<HRDashboard />} />
          
          {/* Examination */}
          <Route path="/exam" element={<ExamDashboard />} />
          
          {/* Finance & Fees */}
          <Route path="/finance" element={<FinanceDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';

// Layout & Core
import { AppShell } from './components/layout/AppShell';
import { DashboardRouter } from './pages/dashboard/DashboardRouter';
import { useAuthStore } from './store/authStore';

// SIS (Module 1)
import { StudentProfile360 } from './pages/sis/StudentProfile360';
import { AdmissionsPortal } from './pages/sis/AdmissionsPortal';

// Academic (Module 2)
import AcademicDashboard from './modules/academic/AcademicDashboard';

// LMS (Module 4 placeholder)
import LMSDashboard from './modules/lms/LMSDashboard';

function App() {
  const login = useAuthStore((state) => state.login);

  useEffect(() => {
    // Auto-login as system_admin for development purposes
    login('system_admin');
  }, [login]);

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

          {/* 
              Future Module 3 (Clinical) will be added here like this:
              <Route path="/clinical" element={<ClinicalDashboard />} /> 
          */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
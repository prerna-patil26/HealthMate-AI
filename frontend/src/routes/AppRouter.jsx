import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Public pages
import LandingPage from '../pages/Landing/LandingPage';
import LoginPage from '../pages/Login/LoginPage';
import RegisterPage from '../pages/Register/RegisterPage';

// Authenticated layout + pages
import AppLayout from '../components/layout/AppLayout';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import AssistantPage from '../pages/Assistant/AssistantPage';
import SymptomsPage from '../pages/Symptoms/SymptomsPage';
import ReportsPage from '../pages/Reports/ReportsPage';
import MedicinesPage from '../pages/Medicines/MedicinesPage';
import TimelinePage from '../pages/Timeline/TimelinePage';
import SettingsPage from '../pages/Settings/SettingsPage';
import AnalyticsPage from '../pages/Analytics/AnalyticsPage';
import StubPage from '../components/common/StubPage';
import AnalyticsPage from '../pages/Analytics/AnalyticsPage';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ---------- Public routes ---------- */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* ---------- Authenticated routes ---------- */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/symptoms" element={<SymptomsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/medicines" element={<MedicinesPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />

          {/* Still stubs — later modules */}
          <Route
            path="/doctors"
            element={<StubPage title="Doctors & Hospitals" phase="Phase 8b" />}
          />
          <Route
            path="/appointments"
            element={<StubPage title="Appointments" phase="Phase 8b" />}
          />
          <Route
            path="/family"
            element={<StubPage title="Family Health" phase="Phase 8b" />}
          />
          <Route
            path="/voice"
            element={<StubPage title="Voice Assistant" phase="Phase 8b" />}
          />
          <Route
            path="/help"
            element={<StubPage title="Help & Support" phase="Phase 8b" />}
          />
          <Route
            path="/profile"
            element={<StubPage title="Profile" phase="Phase 8b" />}
          />
        </Route>

        {/* ---------- Fallback ---------- */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
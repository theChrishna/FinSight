import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AppShell from './components/AppShell';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import DocumentUploadPage from './pages/DocumentUploadPage';
import ResearchDashboardPage from './pages/ResearchDashboardPage';
import CreditAnalysisPage from './pages/CreditAnalysisPage';
import CamReportPage from './pages/CamReportPage';

function App() {
  const [pipelineStep, setPipelineStep] = useState(0);

  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public route — no sidebar, no shell */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected routes — wrapped in AppShell */}
          <Route path="/*" element={
            <ProtectedRoute>
              <AppShell pipelineStep={pipelineStep}>
                <Routes>
                  <Route path="/" element={<Navigate to="/onboard" />} />
                  <Route path="/onboard" element={<OnboardingPage setPipelineStep={setPipelineStep} />} />
                  <Route path="/upload" element={<DocumentUploadPage setPipelineStep={setPipelineStep} />} />
                  <Route path="/research" element={<ResearchDashboardPage />} />
                  <Route path="/analysis" element={<CreditAnalysisPage />} />
                  <Route path="/cam" element={<CamReportPage />} />
                </Routes>
              </AppShell>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

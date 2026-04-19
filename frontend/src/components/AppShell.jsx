import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Building2, FileText, Search, Activity, ClipboardList, Moon, Sun, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AppShell({ children, pipelineStep }) {
  
  const { user, logout } = useAuth();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.body.className = isDark ? 'dark-theme' : 'light-theme';
  }, [isDark]);

  const steps = [
    { label: "Load Data", id: 0 },
    { label: "Ingest Docs", id: 1 },
    { label: "Research", id: 2 },
    { label: "Score", id: 3 },
    { label: "CAM", id: 4 }
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Analyst';

  return (
    <div className="app-container">
      {/* Top Navigation Bar */}
      <header className="topbar">
        <div className="topbar-logo">
          <h2>FinSight</h2>
        </div>

        <nav className="topbar-nav">
          <ul>
            <NavLink to="/onboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Building2 size={18} />
              <span className="label">Onboarding</span>
            </NavLink>
            <NavLink to="/upload" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <FileText size={18} />
              <span className="label">Upload</span>
            </NavLink>
            <NavLink to="/research" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Search size={18} />
              <span className="label">Research</span>
            </NavLink>
            <NavLink to="/analysis" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Activity size={18} />
              <span className="label">Analysis</span>
            </NavLink>
            <NavLink to="/cam" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <ClipboardList size={18} />
              <span className="label">CAM Report</span>
            </NavLink>
          </ul>
        </nav>

        <div className="topbar-actions">
          {/* Theme Toggle */}
          <div className="theme-toggle-simple" onClick={() => setIsDark(!isDark)} title="Toggle Theme">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </div>

          {/* Top-right profile */}
          <div className="topbar-profile">
            <div className="topbar-avatar-group">
              <div className="topbar-avatar">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="" referrerPolicy="no-referrer" />
                ) : (
                  <User size={18} />
                )}
              </div>
              {/* Hover dropdown */}
              <div className="topbar-dropdown">
                <span className="topbar-dropdown-name">{displayName}</span>
                <span className="topbar-dropdown-email">{user?.email}</span>
              </div>
            </div>
            <button className="topbar-logout" onClick={handleLogout} title="Sign Out">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="editorial-area">
          <header className="page-header">
            <p style={{ color: 'var(--text-muted-dark)' }}>Next-Gen AI-Powered Corporate Credit Appraisal Engine</p>
          </header>
          <div id="content-area">
            {children}
          </div>
        </div>
      </main>

      {/* Bottom Pipeline Progress */}
      <div className="bottom-pipeline">
        <ul className="horizontal-progress">
          {steps.map((step, index) => {
            let statusClass = "todo";
            if (step.id < pipelineStep) statusClass = "completed";
            else if (step.id === pipelineStep) statusClass = "active";

            return (
              <li key={step.id} className={`progress-step ${statusClass}`}>
                <div className="step-node"></div>
                <span className="step-label">{step.label}</span>
                {index < steps.length - 1 && <div className="step-line"></div>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

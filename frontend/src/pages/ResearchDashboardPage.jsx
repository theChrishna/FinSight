import { Search, Rocket } from 'lucide-react';

export default function ResearchDashboardPage() {
  return (
    <section className="tab-content active animation-fadeIn">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Search size={28} color="var(--accent)"/> Autonomous Research Dashboard</h2>
      <div className="research-controls card glass">
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label htmlFor="research_company_name">Company Name</label>
          <input type="text" id="research_company_name" placeholder="Enter company name..." style={{ width: '100%' }} />
        </div>
        <button id="launch-research-btn" className="primary-btn" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}><Rocket size={18} /> Launch Research Agents</button>
      </div>

      <div className="agent-grid">
        {/* Terminal view mock */}
        <div className="terminal-console" style={{ minHeight: '300px' }}>
          <p>{`> System: Standing by...`}</p>
        </div>
      </div>
    </section>
  );
}

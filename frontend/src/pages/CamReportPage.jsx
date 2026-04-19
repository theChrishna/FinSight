import { ClipboardList, FileSignature } from 'lucide-react';

export default function CamReportPage() {
  return (
    <section className="tab-content active animation-fadeIn">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ClipboardList size={28} color="var(--accent)"/> Credit Appraisal Memo</h2>
      <p style={{ color: 'var(--text-muted-dark)', marginBottom: '2rem' }}>
        Final algorithmic decision and qualitative reasoning.
      </p>
      
      <div className="card glass">
        <button id="generate-cam-btn" className="primary-btn" style={{ width: '100%', marginBottom: '2rem' }}>
          <FileSignature size={18} /> Generate Executive CAM Report
        </button>

        <div id="cam-report-content" className="editorial-area" style={{ background: 'var(--surface-container-highest)', padding: '2rem', borderRadius: '0.5rem', minHeight: '300px' }}>
          <p style={{ color: 'var(--text-muted-dark)', textAlign: 'center' }}>
            Run the CAM Generator to produce the final investment memo.
          </p>
        </div>
      </div>
    </section>
  );
}

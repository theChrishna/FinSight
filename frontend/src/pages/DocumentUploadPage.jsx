import { useState } from 'react';
import { FileText, UploadCloud, Building2 } from 'lucide-react';

export default function DocumentUploadPage({ setPipelineStep }) {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    // Basic mock logic for now
    const newFiles = Array.from(e.target.files).map(f => ({
      name: f.name,
      classification: 'Financials'
    }));
    setFiles([...files, ...newFiles]);
    setPipelineStep(2);
  };

  return (
    <section className="tab-content active animation-fadeIn">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={28} color="var(--accent)"/> Document Upload & Data Extraction</h2>
      <div className="upload-container">
        <div className="upload-box card glass">
          <input type="file" id="file-input" multiple hidden onChange={handleFileChange} />
          <label htmlFor="file-input" className="file-label" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span className="upload-icon" style={{ fontSize: '3rem', color: 'var(--accent)', marginBottom: '1rem' }}><UploadCloud size={48} strokeWidth={1.5} /></span>
            <p>Click to upload financial documents (PDF)</p>
            <small style={{ color: 'var(--text-muted-dark)' }}>Annual Reports, Bank Statements, GST Returns</small>
          </label>
          <div id="file-list" className="file-list">
            {files.map((file, i) => (
              <div key={i} className="file-item glass" style={{ marginBottom: '1rem', padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>{file.name}</span>
                <span className="badge accent-btn" style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}>{file.classification}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="company-summary card glass">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Building2 size={20} color="var(--accent)"/> Company Info</h3>
          <div id="active-company-info">
            <p className="loading-text" style={{ color: 'var(--text-muted-dark)' }}>No company data loaded.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

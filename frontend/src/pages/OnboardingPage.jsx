import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Package } from 'lucide-react';

export default function OnboardingPage({ setPipelineStep }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company_name: '',
    cin: '',
    industry: 'Manufacturing',
    turnover_cr: 100.0,
    loan_type: 'Working Capital',
    amount_cr: 10.0,
    tenor: 3,
    rate: 12.0
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // Simulate API call and advancement
    setPipelineStep(1);
    navigate('/upload');
  };

  return (
    <section className="tab-content active animation-fadeIn">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Building2 size={28} color="var(--accent)"/> Entity Onboarding</h2>
      <p>Complete the onboarding wizard to define the entity and loan request.</p>

      <div className="card glass">
        <form onSubmit={handleSave}>
          <h3>Entity Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="company_name">Company Name</label>
              <input type="text" id="company_name" value={formData.company_name} onChange={handleChange} placeholder="e.g. Reliance Industries Limited" required />
            </div>
            <div className="form-group">
              <label htmlFor="cin">CIN</label>
              <input type="text" id="cin" value={formData.cin} onChange={handleChange} placeholder="L17110MH1973PLC019786" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="industry">Sector / Industry</label>
              <select id="industry" value={formData.industry} onChange={handleChange}>
                <option>Manufacturing</option>
                <option>IT Services</option>
                <option>Retail</option>
                <option>Healthcare</option>
                <option>Financials</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="turnover_cr">Turnover (in Crores)</label>
              <input type="number" id="turnover_cr" value={formData.turnover_cr} onChange={handleChange} step="1.0" />
            </div>
          </div>

          <h3>Loan Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="loan_type">Loan Type</label>
              <select id="loan_type" value={formData.loan_type} onChange={handleChange}>
                <option>Working Capital</option>
                <option>Term Loan</option>
                <option>Bill Discounting</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="amount_cr">Amount (in Crores)</label>
              <input type="number" id="amount_cr" value={formData.amount_cr} onChange={handleChange} step="0.5" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tenor">Tenure (Years)</label>
              <input type="number" id="tenor" value={formData.tenor} onChange={handleChange} step="1.0" />
            </div>
            <div className="form-group">
              <label htmlFor="rate">Interest Rate (%)</label>
              <input type="number" id="rate" value={formData.rate} onChange={handleChange} step="0.1" />
            </div>
          </div>

          <div className="form-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="primary-btn">Save & Continue</button>
            <button type="button" className="accent-btn" onClick={() => { setPipelineStep(1); navigate('/upload') }}>
              <Package size={16} /> Load Sample (Demo)
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

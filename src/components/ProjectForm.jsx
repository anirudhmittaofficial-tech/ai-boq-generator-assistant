import React, { useState } from 'react';

export default function ProjectForm({ onGenerate, isGenerating, genStatus }) {
  const [formData, setFormData] = useState({
    name: 'Greenfield Residency Phase II',
    type: 'Residential',
    area: 4200,
    floors: 3,
    structure: 'Framed Structure',
    location: 'Bangalore, Karnataka',
    quality: 'Standard',
    year: new Date().getFullYear(),
    plot: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="card" id="formCard">
      <div className="card-title"><i className="ti ti-clipboard-list" style={{ color: 'var(--gold)', fontSize: '16px' }}></i> Project Details</div>
      <div className="card-sub">Enter specifications — AI will apply CPWD engineering thumb rules to compute quantities.</div>
      <div className="form-grid">
        <div className="form-group full">
          <label className="form-label">Project Name</label>
          <input className="form-input" name="name" type="text" placeholder="e.g. Greenfield Residency Phase II" value={formData.name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Project Type</label>
          <select className="form-select" name="type" value={formData.type} onChange={handleChange}>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Industrial">Industrial</option>
            <option value="Mixed-Use">Mixed-Use</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Built-up Area (sq.ft)</label>
          <input className="form-input" name="area" type="number" value={formData.area} min="100" max="500000" onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Number of Floors</label>
          <input className="form-input" name="floors" type="number" value={formData.floors} min="1" max="50" onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Structure Type</label>
          <select className="form-select" name="structure" value={formData.structure} onChange={handleChange}>
            <option value="Framed Structure">Framed Structure</option>
            <option value="Load Bearing">Load Bearing Structure</option>
            <option value="Pre-Engineered">Pre-Engineered Steel</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Location</label>
          <input className="form-input" name="location" type="text" placeholder="City, State" value={formData.location} onChange={handleChange} />
        </div>
        <div className="form-group full">
          <label className="form-label">Material Quality</label>
          <div className="seg-wrap" id="qualitySeg">
            {['Budget', 'Standard', 'Premium'].map(q => (
              <button 
                key={q}
                className={`seg-btn ${formData.quality === q ? 'active' : ''}`} 
                onClick={() => setFormData(prev => ({ ...prev, quality: q }))}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Construction Year</label>
          <input className="form-input" name="year" type="number" value={formData.year} min="2024" max="2030" onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Plot Area (sq.ft) <span style={{ color: 'var(--text3)' }}>(optional)</span></label>
          <input className="form-input" name="plot" type="number" placeholder="e.g. 2800" value={formData.plot} onChange={handleChange} />
        </div>
      </div>
      <div className="divider"></div>
      <button className="btn-generate" disabled={isGenerating} onClick={() => onGenerate(formData)}>
        {isGenerating ? (
          <><span className="spinner"></span> {genStatus || 'Calculating quantities...'}</>
        ) : (
          <><i className="ti ti-sparkles"></i> Generate AI BOQ</>
        )}
      </button>
      <div id="genStatus" style={{ fontSize: '12px', color: 'var(--text3)', textAlign: 'center', marginTop: '8px', minHeight: '18px' }}>
        {!isGenerating && genStatus}
      </div>
      <div className="disclaimer">
        <i className="ti ti-shield-check"></i>
        <span className="disclaimer-text">Cost estimates are generated using CPWD thumb rules, regional material rates, structure type, and quality standards. Final costs may vary based on site conditions, labor rates, and architectural specifications.</span>
      </div>
    </div>
  );
}

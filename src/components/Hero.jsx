import React from 'react';

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <div className="hero-tag"><i className="ti ti-sparkles" style={{ fontSize: '12px' }}></i> AI-Powered · Engineering-Grade Accuracy</div>
        <div className="hero-title">Generate Professional<br />Construction <em>BOQs in Seconds</em></div>
        <div className="hero-desc">Leverage AI and standard CPWD engineering thumb rules to instantly estimate material quantities, construction costs, and project requirements. Enterprise-grade accuracy for civil engineers and contractors.</div>
        <div className="hero-btns">
          <button className="btn btn-gold" onClick={() => document.getElementById('formSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
            <i className="ti ti-sparkles"></i> Generate BOQ
          </button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hv-card">
          <div className="hv-label">LAST ESTIMATE</div>
          <div className="hv-value">₹48.6L</div>
          <div className="hv-delta"><i className="ti ti-trending-up" style={{ fontSize: '13px' }}></i> 3.2% under target</div>
        </div>
        <div className="hv-card">
          <div className="hv-label">MATERIAL TREND</div>
          <div className="sparkline" id="sparkline">
            <span style={{ height: '38%' }}></span><span style={{ height: '55%' }}></span><span style={{ height: '45%' }}></span>
            <span style={{ height: '70%' }}></span><span style={{ height: '58%' }}></span><span style={{ height: '88%' }}></span><span style={{ height: '76%' }}></span>
          </div>
        </div>
        <div className="hv-card">
          <div className="hv-label">AI CONFIDENCE</div>
          <div className="hv-value" style={{ color: 'var(--green)' }}>96.4%</div>
        </div>
      </div>
    </div>
  );
}

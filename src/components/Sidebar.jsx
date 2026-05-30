import React from 'react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-box">🏗</div>
        <div>
          <div className="logo-name">Build<span>IQ</span></div>
          <div className="logo-tagline">AI Construction Suite</div>
        </div>
      </div>
      <div className="nav-group-label">Main</div>
      <div className="nav-item"><i className="ti ti-layout-dashboard"></i> Dashboard</div>
      <div className="nav-item active"><i className="ti ti-file-spreadsheet"></i> BOQ Generator <span className="nav-badge">AI</span></div>
      <div className="nav-item"><i className="ti ti-calculator"></i> Material Calculator</div>
      <div className="nav-item"><i className="ti ti-coin"></i> Cost Estimator</div>
      <div className="nav-group-label">Reports</div>
      <div className="nav-item"><i className="ti ti-chart-bar"></i> Reports <span className="nav-new">New</span></div>
      <div className="nav-item"><i className="ti ti-history"></i> History</div>
      <div className="nav-group-label">System</div>
      <div className="nav-item"><i className="ti ti-settings"></i> Settings</div>
      <div className="nav-item"><i className="ti ti-help-circle"></i> Help &amp; Docs</div>
      <div className="sidebar-bottom">
        <div className="user-pill">
          <div className="avatar-circle">AR</div>
          <div>
            <div className="user-name">Arjun Rajan</div>
            <div className="user-role">Civil Engineer · Pro</div>
          </div>
          <i className="ti ti-dots-vertical" style={{ marginLeft: 'auto', fontSize: '16px', color: 'var(--text3)' }}></i>
        </div>
      </div>
    </aside>
  );
}

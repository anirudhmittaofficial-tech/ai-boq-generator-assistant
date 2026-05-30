import React from 'react';

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="page-title">AI BOQ Generator Assistant</div>
        <div className="page-sub">Generate intelligent Bill of Quantities using AI-powered construction estimation</div>
      </div>
      <div className="topbar-right">
        <button className="icon-btn" title="Notifications"><i className="ti ti-bell"></i><span className="notif-dot"></span></button>
        <button className="icon-btn" title="Search"><i className="ti ti-search"></i></button>
        <div className="avatar-btn" title="Profile">AR</div>
      </div>
    </div>
  );
}

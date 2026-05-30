import React from 'react';
import { inr } from '../utils/constants';

export default function StatsRow({ boqData, projectParams }) {
  const hasData = boqData && boqData.length > 0;
  
  return (
    <div className="stats-row" id="statsRow">
      <div className="stat-card stat-gold">
        <div className="stat-icon gold"><i className="ti ti-currency-rupee"></i></div>
        <div className="stat-label">Total Project Cost</div>
        <div className="stat-value">{hasData ? inr(projectParams.totalCost) : '—'}</div>
        <div>
          {hasData ? (
            <span className="pill pill-green"><i className="ti ti-check" style={{ fontSize: '10px' }}></i> Calculated</span>
          ) : (
            <span className="pill pill-gold">Awaiting input</span>
          )}
        </div>
      </div>
      <div className="stat-card stat-blue">
        <div className="stat-icon blue"><i className="ti ti-package"></i></div>
        <div className="stat-label">Material Types</div>
        <div className="stat-value">{hasData ? boqData.length : '—'}</div>
        <div>
          {hasData ? (
            <span className="pill pill-blue">8 categories</span>
          ) : (
            <span className="pill pill-blue">Not generated</span>
          )}
        </div>
      </div>
      <div className="stat-card stat-green">
        <div className="stat-icon green"><i className="ti ti-calendar"></i></div>
        <div className="stat-label">Est. Duration</div>
        <div className="stat-value">{hasData ? `${projectParams.duration} mo` : '—'}</div>
        <div>
          {hasData ? (
            <span className="pill pill-green">{projectParams.floors} floor project</span>
          ) : (
            <span className="pill pill-green">Based on floors</span>
          )}
        </div>
      </div>
      <div className="stat-card stat-purple">
        <div className="stat-icon" style={{ background: 'var(--purple-bg)', color: 'var(--purple)' }}><i className="ti ti-star"></i></div>
        <div className="stat-label">Cost Efficiency</div>
        <div className="stat-value">
          {hasData ? (projectParams.totalCost < 5000000 ? 'A+' : projectParams.totalCost < 15000000 ? 'A' : 'B+') : '—'}
        </div>
        <div>
          {hasData ? (
            <span className="pill pill-green">Regional benchmark</span>
          ) : (
            <span className="pill pill-green">Not rated yet</span>
          )}
        </div>
      </div>
    </div>
  );
}

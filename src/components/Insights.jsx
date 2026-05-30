import React, { useState, useEffect } from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { inr } from '../utils/constants';
import { generateInsightsStream } from '../utils/api';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const MaterialBreakdown = ({ boqData }) => {
  if (!boqData || !boqData.length) {
    return (
      <div className="card">
        <div className="card-title"><i className="ti ti-chart-pie" style={{ color: 'var(--blue)', fontSize: '16px' }}></i> Material Cost Breakdown</div>
        <div className="card-sub">Proportional cost by material category</div>
        <div className="chart-wrap" style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)' }}>
          Material cost breakdown will appear after BOQ generation.
        </div>
      </div>
    );
  }

  const labels = boqData.map(i => i.label.split('(')[0].trim());
  const data = boqData.map(i => i.totalCost);
  const colors = boqData.map(i => i.color);
  const total = data.reduce((a, b) => a + b, 0);

  const chartData = {
    labels,
    datasets: [{ data, backgroundColor: colors, borderColor: '#1E293B', borderWidth: 3, hoverOffset: 8 }]
  };

  const options = {
    responsive: true, maintainAspectRatio: false, cutout: '72%',
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => ' ' + ctx.label + ': ' + inr(ctx.raw) + ' (' + Math.round(ctx.raw / total * 100) + '%)' } }
    }
  };

  return (
    <div className="card">
      <div className="card-title"><i className="ti ti-chart-pie" style={{ color: 'var(--blue)', fontSize: '16px' }}></i> Material Cost Breakdown</div>
      <div className="card-sub">Proportional cost by material category</div>
      <div id="legendDoughnut" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
        {boqData.map(i => (
          <span key={i.mat} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--text2)' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '2px', background: i.color, flexShrink: 0 }}></span>
            {i.label.split('(')[0].trim().split(' ')[0]} {Math.round(i.totalCost / total * 100)}%
          </span>
        ))}
      </div>
      <div className="chart-wrap" style={{ height: '180px' }}>
        <Doughnut data={chartData} options={options} />
      </div>
    </div>
  );
};

const BudgetUtilization = ({ boqData }) => {
  if (!boqData || !boqData.length) {
    return (
      <div className="card" style={{ flex: 1 }}>
        <div className="card-title"><i className="ti ti-trending-up" style={{ color: 'var(--green)', fontSize: '16px' }}></i> Budget Utilization</div>
        <div className="card-sub">Allocated vs estimated spend per category</div>
        <div style={{ fontSize: '12px', color: 'var(--text3)', padding: '8px 0' }}>Generate a BOQ to see budget breakdown.</div>
      </div>
    );
  }

  const total = boqData.reduce((a, i) => a + i.totalCost, 0);

  return (
    <div className="card" style={{ flex: 1 }}>
      <div className="card-title"><i className="ti ti-trending-up" style={{ color: 'var(--green)', fontSize: '16px' }}></i> Budget Utilization</div>
      <div className="card-sub">Allocated vs estimated spend per category</div>
      <div>
        {boqData.map(item => {
          const pct = Math.round(item.totalCost / total * 100);
          return (
            <div className="prog-item" key={item.mat}>
              <div className="prog-header">
                <span className="prog-label">{item.label}</span>
                <span className="prog-val" style={{ color: 'var(--text)' }}>{inr(item.totalCost)} <span style={{ color: 'var(--text3)' }}>({pct}%)</span></span>
              </div>
              <div className="prog-track">
                <div className="prog-fill" style={{ width: `${pct}%`, background: item.color }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PhaseDistribution = ({ boqData, type }) => {
  const phases = ['Foundation', 'Structure', 'Masonry', 'Finishing', 'MEP', 'Misc'];
  const total = boqData.reduce((a, i) => a + i.totalCost, 0);
  const pcts = [0.17, 0.30, 0.18, 0.22, 0.10, 0.03];
  const vals = pcts.map(p => Math.round(total * p / 100000) / 10);

  const data = {
    labels: phases,
    datasets: [{
      label: 'Cost (₹L)',
      data: vals,
      backgroundColor: ['#F59E0B', '#F59E0B', '#3B82F6', '#3B82F6', '#10B981', '#64748B'],
      borderRadius: 5, borderSkipped: false
    }]
  };

  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ' ₹' + ctx.raw.toFixed(1) + 'L' } } },
    scales: {
      x: { ticks: { color: '#64748B', font: { size: 11 } }, grid: { display: false }, border: { color: 'rgba(255,255,255,0.07)' } },
      y: { ticks: { color: '#64748B', font: { size: 11 }, callback: v => '₹' + v + 'L' }, grid: { color: 'rgba(255,255,255,0.05)' }, border: { color: 'transparent' } }
    }
  };

  return (
    <div className="card fade-in">
      <div className="card-title"><i className="ti ti-chart-bar" style={{ color: 'var(--blue)', fontSize: '16px' }}></i> Project Cost Distribution by Phase</div>
      <div className="card-sub">Estimated cost split across construction phases</div>
      <div className="chart-wrap" style={{ height: '220px' }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

const AIAnalysis = ({ projectParams, apiKey, demoMode }) => {
  const [output, setOutput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  const generate = async () => {
    setIsStreaming(true);
    setOutput('');
    try {
      const gen = generateInsightsStream(projectParams, apiKey, demoMode);
      for await (const chunk of gen) {
        setOutput(prev => prev + chunk);
      }
    } catch (e) {
      setOutput(e.message);
    } finally {
      setIsStreaming(false);
    }
  };

  useEffect(() => {
    generate();
  }, [projectParams]);

  const cards = [
    { icon: 'ti-trending-down', cls: 'green', title: 'Cost optimization found', desc: projectParams.quality === 'Premium' ? 'Switching to Standard-grade tiles can save ~12% on finishing costs without visible quality loss.' : 'Using M-Sand instead of river sand can reduce sand costs by 15% with no structural impact.' },
    { icon: 'ti-bulb', cls: 'blue', title: 'Material recommendation', desc: projectParams.type === 'Residential' ? 'Fe550D steel is recommended over Fe500 for seismic zones — only 4% cost premium with 10% better ductility.' : 'High-performance concrete M30 mix is recommended for commercial footings.' },
    { icon: 'ti-alert-triangle', cls: 'gold', title: 'Risk alert · Steel prices', desc: 'TMT steel prices forecast to rise 6–9% in next quarter. Recommend bulk procurement or forward contract now.' },
    { icon: 'ti-piggy-bank', cls: 'green', title: 'Budget-saving opportunity', desc: 'Sourcing vitrified tiles from Morbi cluster directly can cut tile cost by ₹22–28/sqft vs. local distributors.' }
  ];

  return (
    <div className="card fade-in" id="insightsSection">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
        <div style={{ width: '38px', height: '38px', background: 'var(--purple-bg)', border: '1px solid var(--purple-border)', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>🤖</div>
        <div>
          <div className="card-title" style={{ marginBottom: '2px' }}>AI Construction Insights</div>
          <div style={{ fontSize: '11px', color: 'var(--text3)' }}>Powered by Gemini 2.0 Flash · Engineering + Market Analysis</div>
        </div>
        <button className="btn-sm" style={{ marginLeft: 'auto' }} onClick={generate} disabled={isStreaming}><i className="ti ti-refresh"></i> Refresh</button>
      </div>
      <div className={`ai-output-box ${isStreaming ? 'streaming-cursor' : ''}`} style={{ whiteSpace: 'pre-wrap' }}>
        {output || 'Insights will appear after generating your BOQ...'}
      </div>
      <div className="insights-grid" style={{ marginTop: '14px' }}>
        {cards.map((c, i) => (
          <div className="insight-item" key={i}>
            <div className={`ins-icon ${c.cls}`}><i className={`ti ${c.icon}`}></i></div>
            <div>
              <div className="ins-title">{c.title}</div>
              <div className="ins-desc">{c.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default { MaterialBreakdown, BudgetUtilization, PhaseDistribution, AIAnalysis };

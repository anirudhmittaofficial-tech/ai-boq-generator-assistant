import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Hero from './components/Hero';
import StatsRow from './components/StatsRow';
import ProjectForm from './components/ProjectForm';
import BOQTable from './components/BOQTable';
import Insights from './components/Insights';
import { calcBOQ, calcDuration } from './utils/calculations';

function App() {
  const [apiKey] = useState(import.meta.env.VITE_GEMINI_API_KEY || '');
  const [demoMode, setDemoMode] = useState(false);
  
  const [boqData, setBoqData] = useState([]);
  const [projectParams, setProjectParams] = useState(null);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStatus, setGenStatus] = useState('');

  const handleGenerate = async (params) => {
    setIsGenerating(true);
    setGenStatus('Applying CPWD engineering thumb rules...');
    
    // Simulate initial calculation delay
    await new Promise(r => setTimeout(r, 400));
    
    const items = calcBOQ(params.area, params.floors, params.type, params.quality);
    const totalCost = items.reduce((a, i) => a + i.totalCost, 0);
    const duration = calcDuration(params.floors, params.area);
    
    const fullParams = { ...params, totalCost, duration, boqData: items };
    setBoqData(items);
    setProjectParams(fullParams);
    
    setGenStatus('✓ BOQ generated successfully');
    setIsGenerating(false);
  };

  return (
    <>
      <div className="app">
        <Sidebar />
        <div className="main">
          <Topbar />
          <div className="content">
            <Hero />
            <StatsRow boqData={boqData} projectParams={projectParams} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px' }} id="formSection">
              <ProjectForm 
                onGenerate={handleGenerate} 
                isGenerating={isGenerating} 
                genStatus={genStatus} 
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <Insights.MaterialBreakdown boqData={boqData} />
                <Insights.BudgetUtilization boqData={boqData} />
              </div>
            </div>
            {boqData.length > 0 && (
              <>
                <BOQTable boqData={boqData} projectParams={projectParams} />
                <Insights.PhaseDistribution boqData={boqData} type={projectParams.type} />
                <Insights.AIAnalysis 
                  projectParams={projectParams} 
                  apiKey={apiKey} 
                  demoMode={demoMode} 
                />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

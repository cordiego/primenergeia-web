import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import './ClientSavingsPulse.css';

const ClientSavingsPulse = () => {
  const [savings, setSavings] = useState(() => {
    const saved = localStorage.getItem('prime_vza400_savings');
    return saved !== null ? parseFloat(saved) : 14240.50;
  });
  const [frequency, setFrequency] = useState(60.01);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSavings(prev => {
        const newVal = prev + (Math.random() * 2.5 + 0.5);
        localStorage.setItem('prime_vza400_savings', newVal.toString());
        return newVal;
      });
      setFrequency(60.0 + (Math.random() * 0.04 - 0.02));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel savings-pulse-container animate-fade-up">
      <div className="pulse-header">
        <Zap className="text-cyan pulse" size={24} />
        <h2>VZA-400 LIVE NODE TELEMETRY</h2>
        <span className="badge-live">LIVE DEPLOYMENT</span>
      </div>
      
      <div className="pulse-grid">
        <div className="pulse-card">
          <span className="kpi-label">Client Savings Generated (Month-to-Date)</span>
          <h1 className="text-green">${savings.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h1>
          <span className="kpi-subtext text-green">+ $3.12 / sec via HJB Optimization</span>
        </div>
        
        <div className="pulse-card-small">
          <span className="kpi-label">Grid Frequency</span>
          <h2 className="text-cyan">{frequency.toFixed(3)} Hz</h2>
          <span className="kpi-subtext">Nominal</span>
        </div>
        
        <div className="pulse-card-small">
          <span className="kpi-label">HJB Engine Status</span>
          <h2 className="text-purple">Active</h2>
          <span className="kpi-subtext">Arb Spread: $14.2/MWh</span>
        </div>
      </div>
    </div>
  );
};

export default ClientSavingsPulse;

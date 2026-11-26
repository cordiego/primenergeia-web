import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ClientSavingsPulse from './ClientSavingsPulse';
import './InteractiveDashboard.css';

const telemetryData = [
  { time: '00:00', solar: 40, wind: 20, storage: 20 },
  { time: '04:00', solar: 70, wind: 40, storage: 30 },
  { time: '08:00', solar: 100, wind: 60, storage: 45 },
  { time: '10:00', solar: 160, wind: 95, storage: 60 },
  { time: '12:00', solar: 120, wind: 85, storage: 60 },
  { time: '14:00', solar: 130, wind: 110, storage: 90 },
  { time: '16:00', solar: 150, wind: 70, storage: 40 },
  { time: '18:00', solar: 60, wind: 60, storage: 35 },
];

const tabs = ['Overview', 'Assets', 'Telemetry', 'Storage', 'Grid', 'Reports'];

const InteractiveDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="idash-container">
      {/* Top Header */}
      <div className="idash-header">
        <div className="idash-logo">
          <span className="text-cyan">PRIME</span>nergeia
        </div>
        <div className="idash-nav">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`idash-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="idash-controls">
          <div className="idash-notification-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="idash-content">
        {activeTab === 'Telemetry' && (
          <div className="idash-telemetry-view animate-fade-in">
            <div className="idash-card chart-card">
              <div className="chart-header">
                <h3>ASSET PERFORMANCE: GLOBAL ARRAY</h3>
                <span className="chart-badge">24h ▼</span>
              </div>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={telemetryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00d1ff" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#00d1ff" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorWind" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#c77dff" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#c77dff" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorStorage" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00ff9d" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#00ff9d" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3143" vertical={false} />
                    <XAxis dataKey="time" stroke="#5a657e" tick={{fill: '#5a657e', fontSize: 12}} tickLine={false} axisLine={false} />
                    <YAxis stroke="#5a657e" tick={{fill: '#5a657e', fontSize: 12}} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f141f', border: '1px solid #2a3143', borderRadius: '8px', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="storage" stroke="#00ff9d" strokeWidth={3} fillOpacity={1} fill="url(#colorStorage)" />
                    <Area type="monotone" dataKey="wind" stroke="#c77dff" strokeWidth={3} fillOpacity={1} fill="url(#colorWind)" />
                    <Area type="monotone" dataKey="solar" stroke="#00d1ff" strokeWidth={3} fillOpacity={1} fill="url(#colorSolar)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-legend">
                <span className="legend-item"><div className="dot" style={{backgroundColor: '#00d1ff'}}></div> Solar</span>
                <span className="legend-item"><div className="dot" style={{backgroundColor: '#c77dff'}}></div> Wind</span>
                <span className="legend-item"><div className="dot" style={{backgroundColor: '#00ff9d'}}></div> Storage</span>
              </div>
            </div>
            <div className="idash-side-cards">
              <div className="idash-card architecture-card">
                <h3>TECHNOLOGICAL LAYER CAKE</h3>
                <div className="layer-item"><span>Application Layer</span> <div className="tags"><span>UI</span><span>Analytics</span></div></div>
                <div className="layer-item"><span>Orchestration Layer</span> <div className="tags"><span>AI/ML Optim.</span></div></div>
                <div className="layer-item"><span>Control Layer</span> <div className="tags"><span>EMS</span><span>SCADA</span></div></div>
                <div className="layer-item"><span>Network Layer</span> <div className="tags"><span>Grid/IoT Conn.</span></div></div>
                <div className="layer-item"><span>Physical Layer</span> <div className="tags"><span>Solar</span><span>Electrolysis</span></div></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Grid' && (
          <div className="idash-grid-view animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="idash-card">
              <h3>SEN MACRO-ZONAL TOPOLOGY (FBSDE STRESS GRADIENTS)</h3>
              <p style={{ color: '#a0aec0', fontSize: '0.85rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                Node-by-node mapping of the 2,000+ SEN nodes introduces the Curse of Dimensionality. Instead, the HJB-FBSDE engine computes macroeconomic turbulence across Gerencias de Control Regional as a stochastic continuum (Navier-Stokes flow), maintaining VZA-400 node-level precision exclusively where PRIME edge appliances are deployed.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(0, 209, 255, 0.05)', borderRadius: '8px', borderLeft: '3px solid #00d1ff' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>GCR Oriental</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: '#a0aec0' }}>Flow Gradient</span>
                    <span className="text-cyan">μ = 0.82</span>
                  </div>
                </div>
                
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', borderLeft: '3px solid #22c55e' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>GCR Occidental</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: '#a0aec0' }}>Flow Gradient</span>
                    <span className="text-green">μ = 0.31</span>
                  </div>
                </div>
                
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', borderLeft: '3px solid #8b5cf6' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>GCR Peninsular</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: '#a0aec0' }}>Flow Gradient</span>
                    <span className="text-purple">μ = 1.15</span>
                  </div>
                </div>
                
                <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', borderLeft: '3px solid #fbc02d' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>GCR Norte</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: '#a0aec0' }}>Flow Gradient</span>
                    <span className="text-gold">μ = 0.65</span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem' }}>
              <div className="idash-card grid-card">
                <h3 style={{ marginBottom: '1rem' }}>SYSTEM ARCHITECTURE: H2/NH3 PRODUCTION</h3>
                <img src="/h2_nh3_circuit_perfect.png" alt="Grid Architecture" className="grid-image" style={{ width: '100%', height: 'auto', objectFit: 'contain', borderRadius: '8px' }} />
              </div>
              <div className="idash-side-cards" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="idash-card status-card">
                  <p>VZA-400 Asset Status</p>
                  <h2 className="text-green">ACTIVE</h2>
                  <p>Edge Efficiency</p>
                  <h3 className="text-cyan">96.7%</h3>
                </div>
                <div className="idash-card status-card">
                  <p>Mean-Field Stochastic Solver</p>
                  <h2 className="text-green">ONLINE</h2>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Overview' && (
          <div className="idash-overview-view animate-fade-in">
            <ClientSavingsPulse />
            <div className="idash-kpi-grid" style={{ marginBottom: '1.5rem', marginTop: '1rem' }}>
              <div className="idash-card">
                <p className="kpi-label">PML Arbitrage Spread</p>
                <h2 className="text-cyan">+$14.2 MWH</h2>
                <p className="kpi-subtext">+2.1% today</p>
              </div>
              <div className="idash-card">
                <p className="kpi-label">Node VZA-400 Load</p>
                <h2 className="text-purple">120 MW</h2>
                <p className="kpi-subtext">Stable</p>
              </div>
              <div className="idash-card">
                <p className="kpi-label">Grid Frequency</p>
                <h2 className="text-green">60.01 Hz</h2>
                <p className="kpi-subtext">Nominal</p>
              </div>
              <div className="idash-card">
                <p className="kpi-label">AI Optimization</p>
                <h2 className="text-cyan">Active</h2>
                <p className="kpi-subtext">HJB Solver Running</p>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'Assets' && (
          <div className="idash-assets-view animate-fade-in">
            <div className="idash-card">
              <h3 style={{ marginBottom: '1.5rem', letterSpacing: '1px', fontSize: '0.85rem' }}>GRID ASSETS STATUS</h3>
              <div className="asset-list">
                <div className="layer-item">
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 'bold' }}>Perovskite Solar Array Alpha</span>
                    <span style={{ fontSize: '0.75rem', color: '#a0aec0' }}>Uptime: 99.9% | Node: VZA-400</span>
                  </div>
                  <div className="tags"><span className="text-green" style={{ background: 'rgba(0,255,157,0.1)' }}>Online</span><span>120 MW</span></div>
                </div>
                <div className="layer-item">
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 'bold' }}>BESS Storage Cluster #1</span>
                    <span style={{ fontSize: '0.75rem', color: '#a0aec0' }}>Discharging | SoC: 68%</span>
                  </div>
                  <div className="tags"><span className="text-cyan" style={{ background: 'rgba(0,209,255,0.1)' }}>Active</span><span>+45 MW</span></div>
                </div>
                <div className="layer-item">
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 'bold' }}>Electrolyzer Unit H2</span>
                    <span style={{ fontSize: '0.75rem', color: '#a0aec0' }}>Standby | Awaiting Surplus</span>
                  </div>
                  <div className="tags"><span style={{ color: '#a0aec0', background: 'rgba(255,255,255,0.05)' }}>Standby</span><span>0 MW</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Storage' && (
          <div className="idash-storage-view animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            <div className="idash-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '140px', border: '3px solid #5a657e', borderRadius: '8px', position: 'relative', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <div style={{ position: 'absolute', bottom: '0', width: '100%', height: '68%', background: 'linear-gradient(to top, #00ff9d, #00d1ff)' }}></div>
                <div style={{ position: 'absolute', top: '-10px', left: '25%', width: '50%', height: '10px', background: '#5a657e', borderRadius: '4px 4px 0 0' }}></div>
              </div>
              <h2>System SoC: <span className="text-green">68%</span></h2>
              <p style={{ color: '#a0aec0', margin: '0.5rem 0' }}>Total Capacity: 200 MWh</p>
            </div>
            <div className="idash-side-cards">
              <div className="idash-card">
                <p className="kpi-label">Current Flow</p>
                <h2 className="text-cyan">-45.2 MW</h2>
                <p className="kpi-subtext text-cyan">Discharging (PML Peak)</p>
              </div>
              <div className="idash-card">
                <p className="kpi-label">Cycle Health</p>
                <h2 className="text-purple">98.4%</h2>
                <p className="kpi-subtext">Degradation minimal</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Reports' && (
          <div className="idash-reports-view animate-fade-in">
            <div className="idash-card">
              <h3 style={{ marginBottom: '1.5rem', letterSpacing: '1px', fontSize: '0.85rem' }}>SOVEREIGN INTELLIGENCE LOGS</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(0, 209, 255, 0.05)', borderRadius: '8px', borderLeft: '3px solid #00d1ff' }}>
                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>PML Arbitrage Execution - August</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#a0aec0' }}>Algorithm: HJB / MFG | Node: VZA-400</p>
                  </div>
                  <a href="/PML_Arbitrage_Execution_Q3_Final.pdf" target="_blank" rel="noopener noreferrer" className="btn" style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '4px', padding: '0.5rem 1rem', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>
                    View PDF
                  </a>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', borderLeft: '3px solid #c77dff' }}>
                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Harmonic Disturbance Mitigation</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#a0aec0' }}>Event ID: #8492 | Prevented Loss: $12,400</p>
                  </div>
                  <a href="/Harmonic_Disturbance_Mitigation.txt?v=3" target="_blank" rel="noopener noreferrer" className="btn" style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '4px', padding: '0.5rem 1rem', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>
                    View Log
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveDashboard;

import React from 'react';
import './EpicLabPitch.css';
import InteractiveDashboard from './InteractiveDashboard';

const EpicLabPitch = () => {
  return (
    <div className="epic-lab-pitch animate-fade-in">
      {/* 1. HERO SECTION: Problem + Solution + Value in 30 seconds */}
      <section className="pitch-section pitch-hero" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '4rem' }}>
        <div className="hero-text">
          <div className="compliance-tag" style={{ display: 'inline-block', background: 'rgba(0, 209, 255, 0.1)', color: '#00d1ff', padding: '0.5rem 1rem', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '1rem', border: '1px solid rgba(0, 209, 255, 0.2)' }}>Problema Resuelto: Inestabilidad en el MEM</div>
          <h1 className="hero-title" style={{ fontSize: '3rem', fontWeight: '800', lineHeight: '1.2', marginBottom: '1rem' }}>
            Estabilidad Determinística.<br/><span className="text-cyan">Cero Pérdidas por Armónicos.</span>
          </h1>
          <p className="hero-subtitle" style={{ fontSize: '1.2rem', color: '#a0aec0', maxWidth: '700px', lineHeight: '1.6' }}>
            Protegemos tus activos de generación contra penalizaciones del CENACE mediante <strong>arbitraje de PML predictivo</strong>. Solo en el nodo VZA-400, demostramos un valor de mercado de <strong className="text-cyan">$2.5M USD recuperados</strong>.
          </p>
          <div className="hero-moat glass-panel" style={{ marginTop: '1.5rem', background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid #c77dff' }}>
            <strong>Nuestro Foso Técnico:</strong> Una arquitectura única que fusiona Control Estocástico (HJB/MFG) y módulos solares de perovskita (Granas) que nadie más posee.
          </div>
        </div>
        <div className="hero-ctas" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button className="btn btn-primary" onClick={() => window.location.href='mailto:diego@primenergeia.com?subject=Demo Epic Lab'} style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>Agenda una Demo de Inversión</button>
        </div>
        <div className="hero-visual-wrapper" style={{ marginTop: '2rem' }}>
          <InteractiveDashboard />
        </div>
      </section>

      {/* 2. Pilares */}
      <section className="pitch-pilares">
        <div className="pilar-card glass-panel animate-fade-up delay-1">
          <h3>1. Control de Red (Grid)</h3>
          <p>Eliminamos desviaciones antes de que ocurran. Nuestro motor resuelve ecuaciones HJB en tiempo real, inyectando inercia sintética exacta.</p>
          <img src="/prime_grid_asset.png" alt="Grid Asset" />
        </div>
        <div className="pilar-card glass-panel animate-fade-up delay-1">
          <h3>2. Granas (Materiales)</h3>
          <p>Módulos de perovskita/silicio ultra-eficientes optimizados vía modelos bayesianos (46.2% PCE Validado).</p>
          <img src="/architecture.png" alt="Granas Architecture" />
        </div>
      </section>

      {/* 3. Sinergia */}
      <section className="pitch-sinergia glass-panel animate-fade-up delay-2">
        <h2 className="text-purple">El Diferenciador Único: La Sinergia</h2>
        <p style={{ marginTop: '1rem', fontSize: '1.1rem', color: 'var(--slate-300)' }}>Granas captura el exceso de capacidad renovable (curtailment) a máxima eficiencia. El motor matemático de Grid usa esa capacidad para proveer servicios conexos críticos en el MEM, o la dirige a síntesis de hidrógeno verde. <br/><br/><strong>HJB Control + Física de Perovskitas = Un foso técnico inquebrantable.</strong></p>
      </section>

      {/* 4. Traccion */}
      <section className="pitch-traccion animate-fade-up delay-3">
        <h2>Credibilidad Validada: Nodo VZA-400</h2>
        <div className="stats-grid" style={{ marginTop: '2rem' }}>
          <div className="stat-card dashboard-card">
            <div className="stat-value text-cyan">$2.5M</div>
            <div className="stat-label">Valor Generado USD (Anual)</div>
          </div>
          <div className="stat-card dashboard-card">
            <div className="stat-value text-purple">100%</div>
            <div className="stat-label">Evación de Penalizaciones</div>
          </div>
          <div className="stat-card dashboard-card">
            <div className="stat-value text-green">15-min</div>
            <div className="stat-label">Respuesta Determinística</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EpicLabPitch;

import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Cpu,
  Download,
  FileCheck2,
  Flame,
  Landmark,
  Layers,
  Lock,
  Shield,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  SBU_MATRIX,
  SAT_TIERS,
  ENERGY_PRODUCTS,
  QUANT_OHLC_BACKTEST,
  LEGAL_ENTITY,
  DDQ_CHECKLIST,
} from '../data/catalog';
import {
  GranasOxygenPanelCanvas,
  GridHjbFaultCanvas,
  FiscalSatLiveEngine,
  EurekaMechanicsChart,
} from './ProductMechanics';

/* ==========================================================================
   1. HOME OVERVIEW SHOWROOM (#/)
   ========================================================================== */
export function HomeOverview({ lang, onOpenOrder }) {
  const es = lang === 'es';
  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">
              <Building2 size={14} aria-hidden="true" />
              PRIMEnergeia LLC (Wyoming, USA) · Institutional Technology Showroom
            </div>
            <h1 className="hero-title">
              {es
                ? 'Ingeniería Determinística con Mecánica Verificable: Fiscal, Redes HJB, Capital y Materiales O₂.'
                : 'Deterministic Engineering With Live Verifiable Mechanics: Tax, HJB Grids, Quant & O₂ Materials.'}
            </h1>
            <p className="hero-sub">
              {es
                ? 'Diseñado para superar escrutinio institucional de fondos y socios directivos. Inspecciona la mecánica real de cada producto en vivo, descarga dictámenes auditables y contrata directamente vía PRIMEnergeia LLC (tesorería Mercury Bank).'
                : 'Built to pass institutional hedge-fund and managing-partner diligence. Inspect live product mechanics directly in your browser, download verifiable briefs, and contract through PRIMEnergeia LLC (Mercury Treasury).'}
            </p>
            <div className="cta-row">
              <a className="btn btn-gold" href="#/fiscal-sat">
                {es ? 'Probar PRIME-FiscalSAT™ en Vivo' : 'Run Live PRIME-FiscalSAT™'}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="btn btn-outline" href="#/granas-materials">
                {es ? 'Ver Panel Granas O₂ (60 FPS)' : 'Inspect Granas O₂ Panel'}
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  onOpenOrder({ product: 'PRIME-FiscalSAT™ · Piloto de Validación 24h ($0 USD)' })
                }
              >
                {es ? 'Contratar / Piloto ($0)' : 'Book Pilot ($0)'}
              </button>
            </div>
          </div>

          <div className="kpi-stack">
            <div className="kpi-box">
              <div className="kpi-val">100%</div>
              <div className="kpi-lbl">
                {es ? 'XMLs CFDI 4.0 auditados (cero muestreo)' : 'CFDI 4.0 XMLs audited (zero sampling)'}
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-val">&lt;100 µs</div>
              <div className="kpi-lbl">
                {es ? 'Solver continuo HJB FOC para BESS/SEN' : 'Continuous HJB FOC control latency'}
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-val">2.78</div>
              <div className="kpi-lbl">
                {es ? 'Sharpe OHLC verificado (Kill-Zone Intradía)' : 'OHLC Verified Sharpe (Kill-Zone Intraday)'}
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-val">US LLC</div>
              <div className="kpi-lbl">
                {es ? 'Wyoming · Mercury Bank & IBKR Custody' : 'Wyoming · Mercury Treasury & IBKR Custody'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Validation & Proof-of-Work (Zero Fake Reviews — 100% Verifiable) */}
      <div className="sec-head" style={{ marginBlockStart: '1.5rem' }}>
        <div>
          <div className="eyebrow">
            <Shield size={14} aria-hidden="true" />
            {es ? 'Validación Institucional · Evidencia Verificable (Cero Reseñas Falsas)' : 'Institutional Validation · Verifiable Proof-of-Work'}
          </div>
          <h2>{es ? 'Infraestructura Real & Benchmarks Auditables' : 'Verified Infrastructure & Auditable Benchmarks'}</h2>
          <p>
            {es
              ? 'En lugar de testimonios anónimos de marketing, respaldamos cada producto con rieles bancarios y de custodia reales, evidencia empírica reproducible y un piloto gratuito de 24 horas antes de cualquier pago.'
              : 'Instead of unverified retail testimonials, every product is backed by real US banking & custody rails, reproducible empirical benchmarks, and a zero-cost 24-hour validation pilot before settlement.'}
          </p>
        </div>
        <a className="btn btn-outline btn-sm" href="#/sovereign-studio">
          {es ? 'Ver Checklist DDQ Completo →' : 'Full DDQ Checklist →'}
        </a>
      </div>

      <div className="trust-bar" aria-label="Institutional Infrastructure Rails">
        <div className="trust-pill">
          <div className="t-top">{es ? 'Entidad Legal' : 'Legal Entity'}</div>
          <div className="t-val">PRIMEnergeia LLC (WY)</div>
        </div>
        <div className="trust-pill">
          <div className="t-top">{es ? 'Tesorería US' : 'US Treasury'}</div>
          <div className="t-val">Mercury Bank (ACH/Wire)</div>
        </div>
        <div className="trust-pill">
          <div className="t-top">{es ? 'Custodia Quant' : 'Quant Custody'}</div>
          <div className="t-val">Interactive Brokers LLC</div>
        </div>
        <div className="trust-pill">
          <div className="t-top">{es ? 'Base Matemática' : 'Math Foundation'}</div>
          <div className="t-val">ITAM · HJB / Stochastic</div>
        </div>
        <div className="trust-pill">
          <div className="t-top">{es ? 'Seguridad Datos' : 'Data Privacy'}</div>
          <div className="t-val">100% Zero-Cloud Local</div>
        </div>
      </div>

      <div className="proof-grid">
        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row"><span className="pill-emerald">LIVE SAVE · NOV 2026</span></div>
            <h3 style={{ fontSize: '1.02rem' }}>{es ? 'Compuerta VIX Verificada' : 'Verified VIX Kill-Gate Save'}</h3>
            <p>
              {es
                ? 'Del 21 al 26 nov (VIX 26.8–35.9), el bloqueo determinístico mantuvo $0 en riesgo alcista apalancado mientras SNXX cayó -43.2%.'
                : 'During Nov 21–26 (VIX 26.8–35.9), our deterministic Kill-Gate held $0 long leveraged risk while SNXX fell -43.2%.'}
            </p>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row"><span className="pill-gold">249-DAY OHLC AUDIT</span></div>
            <h3 style={{ fontSize: '1.02rem' }}>{es ? 'Backtest Sin Lookahead' : 'Zero-Lookahead OHLC Audit'}</h3>
            <p>
              {es
                ? 'VIX rezagado T-1, gaps overnight reales y comisiones 0.58% RT: SNDQ intradía Sharpe 2.78 (-0.65% MaxDD); SNDK 1x Sharpe 1.18.'
                : 'T-1 lagged VIX, real overnight gaps & 0.58% RT fees: SNDQ intraday 2.78 Sharpe (-0.65% MaxDD); SNDK 1x 1.18 Sharpe.'}
            </p>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row"><span className="pill-slate">STATUTORY SPEC</span></div>
            <h3 style={{ fontSize: '1.02rem' }}>{es ? 'Alineación Legal Exacta' : 'Direct Statutory Alignment'}</h3>
            <p>
              {es
                ? 'Reglas determinísticas codificadas sobre Art. 27 Fracc. III LISR, Art. 5 LIVA, Art. 78 LISR y CRE RES/550/2021 (<100 µs HJB).'
                : 'Deterministic Python rules mapped directly to Mexican Art. 27 LISR, Art. 5 LIVA, Art. 78 LISR & CRE RES/550/2021.'}
            </p>
          </div>
        </article>

        <article className="sbu-card featured">
          <div>
            <div className="sbu-badge-row"><span className="pill-gold">VERIFY BEFORE YOU PAY</span></div>
            <h3 style={{ fontSize: '1.02rem' }}>{es ? 'Garantía Piloto 24h ($0)' : '24h Free Pilot Guarantee'}</h3>
            <p>
              {es
                ? 'Prueba el motor sobre 1 RFC o 1 CSV anonimizado antes de pagar un centavo. Cero confianza ciega; validación directa sobre tus propios datos.'
                : 'Verify outputs on 1 anonymized RFC or plant CSV in 24h before settling a single dollar via Mercury Bank.'}
            </p>
          </div>
        </article>
      </div>

      {/* Featured Interactive Showcase Preview: Granas O2 Panel Art-Meets-Physics */}
      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Mecánica Interactiva en Tiempo Real' : 'Real-Time Interactive Product Mechanics'}</div>
          <h2>{es ? 'Arte + Física Operativa: Panel Fotoelectroquímico Granas (Emisión O₂)' : 'Art Meets Physics: Granas O₂-Evolving Tandem Panel'}</h2>
          <p>
            {es
              ? 'Una muestra del nivel de detalle técnico disponible en cada división. Mueve irradiancia, temperatura Arrhenius y barrera PIB para observar la evolución anódica de oxígeno en tiempo real.'
              : 'A live preview of the interactive engineering depth across our catalog. Adjust solar irradiance, Arrhenius temperature, and PIB barrier to observe real-time anodic oxygen evolution.'}
          </p>
        </div>
        <a className="btn btn-outline btn-sm" href="#/granas-materials">
          {es ? 'Ir a SBU 2 & 3 →' : 'Open SBU 2 & 3 →'}
        </a>
      </div>
      <GranasOxygenPanelCanvas lang={lang} />

      {/* Product Showroom Cards */}
      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Catálogo Activo · Click-to-Buy' : 'Active Product Catalog · Click-to-Buy'}</div>
          <h2>{es ? 'Showroom de Soluciones por SBU' : 'SBU Product Showroom'}</h2>
        </div>
      </div>

      <div className="card-grid-3">
        <article className="sbu-card featured">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-gold">SBU 5 · COMMERCIAL LIVE</span>
              <span style={{ color: 'var(--emerald)' }}>● CIERRE 2026</span>
            </div>
            <h3>PRIME-FiscalSAT™</h3>
            <p>
              {es
                ? 'Auditoría determinística CFDI 4.0 ↔ Bancos con demo ejecutable en navegador, alertas Art. 27 LISR, Art. 5 LIVA y CUCA/CUFIN en 48 h.'
                : 'Deterministic CFDI 4.0 ↔ Bank reconciliation with live browser audit demo, Art. 27 LISR, Art. 5 LIVA & CUCA/CUFIN in 48h.'}
            </p>
          </div>
          <div className="card-foot">
            <span className="price-tag">$0 → $650 USD</span>
            <a className="btn btn-gold btn-sm" href="#/fiscal-sat">
              {es ? 'Abrir Mecánica →' : 'Open Mechanics →'}
            </a>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-slate">SBU 1 · GRID &amp; BESS</span>
              <span className="pill-emerald">HJB &lt;100 µs</span>
            </div>
            <h3>PRIME-Swarm™ &amp; CodigoRed™</h3>
            <p>
              {es
                ? 'Simulador interactivo de inyección de falla (-0.18 Hz) comparando HJB continuo vs. PID, más suite completa CFE GDMTH & ERCOT.'
                : 'Live -0.18 Hz fault-injection visualizer comparing continuous HJB vs. legacy PID, plus CFE GDMTH & ERCOT BESS financial suite.'}
            </p>
          </div>
          <div className="card-foot">
            <span className="price-tag">$850 → $2,500 USD</span>
            <a className="btn btn-outline btn-sm" href="#/energy-grid">
              {es ? 'Abrir Mecánica →' : 'Open Mechanics →'}
            </a>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-slate">SBU 4 · IBKR CUSTODY</span>
              <span className="pill-gold">1x SPOT + SGOV</span>
            </div>
            <h3>Eureka Sovereign™</h3>
            <p>
              {es
                ? 'Motor cuantitativo VIX con trinquete a T-Bills (SGOV). Custodia IBKR (1x Spot SNDK & SGOV) + investigación OHLC documentada de cobertura intradía.'
                : 'VIX-gated systematic engine with T-Bill profit ratchet. IBKR custody (1x Spot SNDK & SGOV) + documented OHLC intraday hedge research.'}
            </p>
          </div>
          <div className="card-foot">
            <span className="price-tag">{es ? 'Propietario / DDQ' : 'Proprietary / DDQ'}</span>
            <a className="btn btn-outline btn-sm" href="#/eureka-quant">
              {es ? 'Ver Backtest →' : 'Inspect Research →'}
            </a>
          </div>
        </article>
      </div>

      {/* Institutional SBU Governance & Entity Matrix */}
      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Gobernanza & Escrutinio Institucional' : 'Governance & Institutional Scrutiny'}</div>
          <h2>{es ? 'Matriz de Roles por SBU y Estatus de Madurez' : 'SBU Role & Readiness Classification Matrix'}</h2>
        </div>
      </div>

      <div tabIndex={0} role="region" aria-labelledby="sbu-matrix-caption" className="table-wrapper">
        <table
          className="inst-table"
          style={{
            '--label-2': es ? '"Estatus"' : '"Readiness"',
            '--label-3': es ? '"Productos"' : '"Products"',
            '--label-4': es ? '"Mandato Técnico"' : '"Technical Mandate"',
            '--label-5': es ? '"Riel Legal"' : '"Contracting Rail"',
            '--label-6': es ? '"Acceso"' : '"Showroom"',
          }}
        >
          <caption id="sbu-matrix-caption">
            PRIMEnergeia LLC (Wyoming, USA) — SBU Separation &amp; Readiness Transparency
          </caption>
          <thead>
            <tr>
              <th>SBU</th>
              <th>{es ? 'Madurez' : 'Readiness'}</th>
              <th>{es ? 'Productos' : 'Products'}</th>
              <th>{es ? 'Mandato Técnico' : 'Technical Mandate'}</th>
              <th>{es ? 'Entidad / Riel' : 'Entity / Rail'}</th>
              <th>{es ? 'Showroom' : 'Showroom'}</th>
            </tr>
          </thead>
          <tbody>
            {SBU_MATRIX.map((row) => (
              <tr key={row.sbu}>
                <th scope="row">{row.sbu}</th>
                <td className="mono" style={{ fontSize: '0.74rem', color: 'var(--emerald)', fontWeight: 700 }}>{row.status}</td>
                <td style={{ fontWeight: 600 }}>{row.products}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{es ? row.roleEs : row.roleEn}</td>
                <td className="mono" style={{ fontSize: '0.76rem', color: 'var(--gold-bright)' }}>{row.entity}</td>
                <td><a className="btn btn-outline btn-sm" href={row.route}>{es ? 'Abrir →' : 'Open →'}</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sim-box" style={{ marginBlockStart: '1.5rem', display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
        <Landmark size={20} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>
            {es ? 'Transparencia Legal & Tesorería (DDQ Ready): ' : 'Legal & Treasury Transparency (DDQ Ready): '}
          </strong>
          {es ? LEGAL_ENTITY.noteEs : LEGAL_ENTITY.noteEn}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   2. PRIME-FiscalSAT™ SHOWROOM (#/fiscal-sat)
   ========================================================================== */
export function FiscalSatPage({ lang, onOpenOrder }) {
  const es = lang === 'es';
  const [rfcs, setRfcs] = useState(5);
  const [xmlPerRfc, setXmlPerRfc] = useState(450);

  const totalXmls = rfcs * xmlPerRfc;
  const manualHours = Math.round((totalXmls * 1.4) / 60);
  const engineSeconds = Math.max(0.4, totalXmls * 0.0008).toFixed(1);
  const flaggedCashRisk = Math.round(totalXmls * 0.018);
  const recommendedTier =
    rfcs <= 1 ? 'Piloto ($0)' : rfcs <= 5 ? 'Sprint ($650 USD / $12k MXN)' : 'Despacho Pro ($1,350 USD)';

  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">
              <FileCheck2 size={14} aria-hidden="true" />
              SBU 5 · PRIMEnergeia LLC (Commercial Invoice · Mercury Bank)
            </div>
            <h1 className="hero-title">PRIME-FiscalSAT™</h1>
            <p className="hero-sub">
              {es
                ? 'Motor determinístico en Python que audita el 100% de tus XMLs CFDI 4.0 contra estados de cuenta bancarios en 48 horas. Prueba el motor en vivo abajo o descarga un dictamen muestra real.'
                : 'Deterministic Python engine auditing 100% of Mexican CFDI 4.0 XMLs against bank statements in 48 hours. Run the live audit engine below or download a sample executive report.'}
            </p>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() =>
                  onOpenOrder({ product: 'PRIME-FiscalSAT™ · Sprint Cierre Fiscal 2026 ($650 USD / $12,000 MXN)' })
                }
              >
                {es ? 'Contratar Sprint ($650 USD / $12k MXN)' : 'Book 48h Sprint ($650 USD)'}
              </button>
              <a className="btn btn-outline" href="/docs/PRIME_FiscalSAT_OnePager_Cierre2026.pdf" target="_blank" rel="noopener noreferrer">
                <Download size={15} aria-hidden="true" />
                One-Pager (PDF)
              </a>
              <a className="btn btn-outline" href="/docs/PRIME_FiscalSAT_Sample_Dictamen_2026.pdf" target="_blank" rel="noopener noreferrer">
                <Download size={15} aria-hidden="true" />
                {es ? 'Dictamen Muestra (PDF)' : 'Sample Report (PDF)'}
              </a>
            </div>
          </div>

          <div className="sim-box">
            <div className="eyebrow" style={{ marginBlockEnd: '0.85rem' }}>
              <Cpu size={14} aria-hidden="true" />
              {es ? 'Calculadora de Carga CFDI 4.0' : 'CFDI 4.0 Audit Load Estimator'}
            </div>
            <div className="slider-group">
              <div className="slider-top">
                <label htmlFor="sat-rfcs">{es ? 'RFCs empresariales' : 'Corporate RFCs'}</label>
                <strong>{rfcs} RFCs</strong>
              </div>
              <input id="sat-rfcs" type="range" min={1} max={15} value={rfcs} onChange={(e) => setRfcs(Number(e.target.value))} />
            </div>
            <div className="slider-group">
              <div className="slider-top">
                <label htmlFor="sat-xmls">{es ? 'XMLs anuales por RFC' : 'Annual XMLs per RFC'}</label>
                <strong>{xmlPerRfc.toLocaleString('en-US')} XMLs</strong>
              </div>
              <input id="sat-xmls" type="range" min={100} max={2000} step={50} value={xmlPerRfc} onChange={(e) => setXmlPerRfc(Number(e.target.value))} />
            </div>
            <div className="kpi-stack">
              <div className="kpi-box"><div className="kpi-val">{manualHours} h</div><div className="kpi-lbl">{es ? 'Horas ahorradas' : 'Hours saved'}</div></div>
              <div className="kpi-box"><div className="kpi-val">{engineSeconds} s</div><div className="kpi-lbl">{es ? 'Cómputo Python' : 'Python runtime'}</div></div>
              <div className="kpi-box"><div className="kpi-val">~{flaggedCashRisk}</div><div className="kpi-lbl">{es ? 'Hallazgos Art. 27/REP' : 'Art. 27/REP flags'}</div></div>
              <div className="kpi-box"><div className="kpi-val" style={{ fontSize: '0.9rem', color: 'var(--emerald)' }}>{recommendedTier}</div><div className="kpi-lbl">{es ? 'Paquete óptimo' : 'Optimal tier'}</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Executable Browser Audit Mechanics */}
      <FiscalSatLiveEngine lang={lang} />

      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Mesa de Compra Directa · PRIMEnergeia LLC' : 'Direct Commercial Checkout · PRIMEnergeia LLC'}</div>
          <h2>{es ? 'Paquetes Sprint Cierre Fiscal 2026' : 'Fiscal Close 2026 Packages'}</h2>
        </div>
      </div>

      <div className="card-grid-3">
        {SAT_TIERS.map((t) => (
          <article key={t.id} className={`sbu-card ${t.featured ? 'featured' : ''}`}>
            <div>
              <div className="sbu-badge-row">
                <span className={t.featured ? 'pill-gold' : 'pill-slate'}>{es ? t.badgeEs : t.badgeEn}</span>
              </div>
              <h3>{es ? t.nameEs : t.nameEn}</h3>
              <div className="mono" style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--gold-bright)', marginBlock: '0.5rem 0.9rem' }}>
                {t.price}
              </div>
              <ul className="spec-list">
                {(es ? t.bulletsEs : t.bulletsEn).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="card-foot">
              <button
                type="button"
                className={`btn ${t.featured ? 'btn-gold' : 'btn-outline'}`}
                style={{ inlineSize: '100%' }}
                onClick={() => onOpenOrder({ product: `PRIME-FiscalSAT™ · ${t.nameEs} (${t.price})` })}
              >
                {es ? t.ctaEs : t.ctaEn}
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="sim-box" style={{ marginBlockStart: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
        <Lock size={20} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
        <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Zero-Cloud NDA &amp; Commercial Invoice:</strong>{' '}
          {es
            ? 'Procesamiento 100% local en estación cifrada. Facturación internacional vía PRIMEnergeia LLC (Wyoming, USA — Commercial Invoice deducible conforme a RMF Regla 2.7.1.16) y liquidación vía Mercury Bank.'
            : '100% local encrypted workstation processing. International Commercial Invoice issued by PRIMEnergeia LLC (Wyoming, USA) settled via Mercury Bank (ACH / Wire / SWIFT).'}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   3. ENERGY, BESS & GRID CONTROL SHOWROOM (#/energy-grid)
   ========================================================================== */
export function EnergyGridPage({ lang, onOpenOrder }) {
  const es = lang === 'es';
  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">
              <Zap size={14} aria-hidden="true" />
              SBU 1 · Continuous HJB Control &amp; Industrial BESS
            </div>
            <h1 className="hero-title">
              {es
                ? 'Control Óptimo HJB Continuo (<100 µs) & Código de Red 2.0.'
                : 'Continuous HJB Optimal Control (<100 µs) & Grid Code 2.0.'}
            </h1>
            <p className="hero-sub">
              {es
                ? 'Haz clic en "Inyectar Falla de Red (-0.18 Hz)" en el simulador en vivo para comparar el amortiguamiento crítico de nuestro solver HJB continuo frente a un controlador PID tradicional.'
                : 'Click "Inject -0.18 Hz Grid Fault" in the live visualizer to inspect critically damped continuous HJB FOC stabilization against a legacy underdamped PID baseline.'}
            </p>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => onOpenOrder({ product: 'PRIME-Swarm™ · Control Óptimo HJB BESS ($2,500 USD / Sprint)' })}
              >
                {es ? 'Contratar Sprint HJB ($2,500 USD)' : 'Book HJB Sprint ($2,500 USD)'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => onOpenOrder({ product: 'PRIME-CodigoRed™ · Diagnóstico CRE RES/550/2021 ($850 USD / $15k MXN)' })}
              >
                {es ? 'Auditar Código de Red ($850 USD)' : 'Book Grid Code Audit ($850 USD)'}
              </button>
            </div>
          </div>

          <GridHjbFaultCanvas lang={lang} />
        </div>
      </section>

      <div className="card-grid-2">
        {ENERGY_PRODUCTS.map((p) => (
          <article key={p.id} className="sbu-card">
            <div>
              <div className="sbu-badge-row">
                <span className="pill-gold">{p.tag}</span>
                <span className="mono" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{p.price}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{es ? p.descEs : p.descEn}</p>
            </div>
            <div className="card-foot">
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--emerald)' }}>● PRIMEnergeia LLC · MERCURY RAIL</span>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onOpenOrder({ product: `${p.name} (${p.price})` })}>
                {es ? 'Contratar / Piloto →' : 'Engage / Pilot →'}
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Arquitectura del Núcleo' : 'Core Architecture'}</div>
          <h2>{es ? 'Topología de Control PRIME-Kernel' : 'PRIME-Kernel System Topology'}</h2>
        </div>
      </div>
      <div className="card-grid-2">
        <figure className="media-frame"><img src="/prime_grid_asset.png" alt="PRIME Grid HJB Stabilization" loading="lazy" /></figure>
        <figure className="media-frame"><img src="/architecture.png" alt="PRIMEnergeia Full Architecture" loading="lazy" /></figure>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. EUREKA SOVEREIGN QUANT (#/eureka-quant) — 100% HONEST IBKR PERMISSIONS!
   ========================================================================== */
export function EurekaQuantPage({ lang, onOpenOrder }) {
  const es = lang === 'es';
  const [regime, setRegime] = useState('kill');

  const REGIMES = {
    fire: {
      vix: '17.50',
      label: 'FIRE ZONE (VIX ≤ 20.0)',
      color: 'var(--emerald)',
      ibkrLive: es ? '50%–80% SGOV + 18%–45% SNDK 1x Spot (Sharpe 1.18)' : '50%–80% SGOV + 18%–45% SNDK 1x Spot (1.18 Sharpe)',
      research: es ? 'Investigación 2x (SNXX): Sharpe 0.58 — inferior a 1x Spot por decay' : '2x Research (SNXX): 0.58 Sharpe — dominated by 1x Spot',
      ruleEs: 'Ejecución actual en IBKR LLC: 100% instrumentos 1x Spot (SNDK + SGOV + MUNDI). Stop -6% y barrido permanente de utilidades a T-Bills (SGOV).',
      ruleEn: 'Live IBKR LLC scope: 100% 1x Spot equities & T-Bills (SNDK + SGOV + MUNDI). Calibrated -6% stop & permanent profit sweep into SGOV.',
    },
    mid: {
      vix: '22.00',
      label: "NO-MAN'S LAND (20.0 < VIX < 24.0)",
      color: 'var(--gold-bright)',
      ibkrLive: '95% SGOV · 5% USD Cash',
      research: es ? '0% Exposición direccional en zona de ruido' : '0% Directional exposure in transition noise band',
      ruleEs: 'Preservación integral de capital rindiendo ~4.5% anual en US T-Bills esperando resolución de régimen.',
      ruleEn: 'Full capital preservation earning ~4.5% APR in US Treasury Bills awaiting clean regime resolution.',
    },
    kill: {
      vix: '27.10',
      label: 'KILL ZONE (VIX ≥ 24.0)',
      color: 'var(--crimson)',
      ibkrLive: es ? '95% SGOV · 5% USD Cash (0% Riesgo Alcista)' : '95% SGOV · 5% USD Cash (0% Long Equity Risk)',
      research: es ? 'Investigación OHLC SNDQ (-2x Intradía): +6.96%, MaxDD -0.65%, Sharpe 2.78 (no habilitado aún en IBKR)' : 'OHLC Research SNDQ (-2x Intraday): +6.96%, -0.65% MaxDD, 2.78 Sharpe (not yet enabled on IBKR)',
      ruleEs: 'En cuenta IBKR LLC actual: 100% refugio SGOV (salvó -43% de caída en noviembre). El módulo inverso SNDQ permanece en investigación OHLC hasta habilitar permisos ETP complejos.',
      ruleEn: 'Current IBKR LLC custody: 100% SGOV bunker (avoided -43% Nov drawdown). Inverse SNDQ sleeve remains strictly documented OHLC research until complex ETP permissions are enabled.',
    },
  };
  const r = REGIMES[regime];

  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">
              <TrendingUp size={14} aria-hidden="true" />
              SBU 4 · PRIMEnergeia LLC · Interactive Brokers Custody
            </div>
            <h1 className="hero-title">Eureka Sovereign™</h1>
            <p className="hero-sub">
              {es
                ? 'Arquitectura cuantitativa gobernada por régimen CBOE VIX, validación biométrica y trinquete permanente a T-Bills (SGOV). Divulgación estricta: nuestra cuenta IBKR opera actualmente activos 1x Spot y T-Bills (SGOV); los sleeves apalancados/inversos (SNXX/SNDQ) se documentan exclusivamente como investigación empírica OHLC.'
                : 'Volatility-gated quantitative architecture governed by CBOE VIX regimes and a permanent T-Bill profit ratchet. Strict DDQ disclosure: our live IBKR LLC account currently trades 1x Spot equities and US T-Bills (SGOV); leveraged/inverse ETPs (SNXX/SNDQ) are documented strictly as empirical OHLC research.'}
            </p>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => onOpenOrder({ product: 'Eureka Sovereign™ (LLC) · Institutional DDQ & IBKR Tear-Sheet' })}
              >
                {es ? 'Solicitar DDQ & Tear-Sheet IBKR' : 'Request DDQ & IBKR Tear-Sheet'}
              </button>
            </div>
          </div>

          <div className="sim-box">
            <div className="eyebrow"><Flame size={14} aria-hidden="true" />{es ? 'Compuerta Binaria VIX' : 'Binary VIX Regime Gate'}</div>
            <div className="seg-row" role="group" aria-label="VIX Regime Selector">
              <button type="button" className={`seg-btn ${regime === 'fire' ? 'active' : ''}`} onClick={() => setRegime('fire')}>VIX 17.5 · FIRE</button>
              <button type="button" className={`seg-btn ${regime === 'mid' ? 'active' : ''}`} onClick={() => setRegime('mid')}>VIX 22.0 · HOLD</button>
              <button type="button" className={`seg-btn ${regime === 'kill' ? 'active' : ''}`} onClick={() => setRegime('kill')}>VIX 27.1 · KILL</button>
            </div>
            <div className="kpi-box" style={{ marginBlockEnd: '0.85rem', borderColor: r.color }}>
              <div className="mono" style={{ fontSize: '0.76rem', color: r.color, fontWeight: 700 }}>{r.label}</div>
              <div className="mono" style={{ fontSize: '1.85rem', fontWeight: 800, marginBlock: '0.2rem' }}>VIX {r.vix}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{es ? r.ruleEs : r.ruleEn}</div>
            </div>
            <div className="kpi-stack">
              <div className="kpi-box"><div className="kpi-val" style={{ fontSize: '0.88rem', color: 'var(--emerald)' }}>{r.ibkrLive}</div><div className="kpi-lbl">Live IBKR LLC Scope (1x)</div></div>
              <div className="kpi-box"><div className="kpi-val" style={{ fontSize: '0.84rem', color: 'var(--gold-bright)' }}>{r.research}</div><div className="kpi-lbl">OHLC Research Sleeve</div></div>
            </div>
          </div>
        </div>
      </section>

      <EurekaMechanicsChart lang={lang} />

      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Validación Empírica OHLC (Sin Lookahead)' : 'Zero-Lookahead OHLC Research Validation'}</div>
          <h2>{es ? 'Backtest OHLC Real (Gaps Overnight + Comisiones)' : 'Gap-Realistic OHLC Backtest (Net of Fees)'}</h2>
        </div>
      </div>

      <div tabIndex={0} role="region" aria-labelledby="quant-bt-caption" className="table-wrapper">
        <table
          className="inst-table"
          style={{
            '--label-2': '"Horizonte"',
            '--label-3': '"Retorno"',
            '--label-4': '"Max DD"',
            '--label-5': '"Sharpe"',
            '--label-6': es ? '"Dictamen"' : '"Verdict"',
          }}
        >
          <caption id="quant-bt-caption">OHLC Empirical Backtest (249 Trading Days · T-1 Lagged VIX · Research Validation)</caption>
          <thead>
            <tr>
              <th>{es ? 'Estrategia' : 'Strategy'}</th>
              <th>{es ? 'Horizonte' : 'Horizon'}</th>
              <th>{es ? 'Retorno' : 'Return'}</th>
              <th>Max DD</th>
              <th>Sharpe</th>
              <th>{es ? 'Dictamen' : 'Verdict'}</th>
            </tr>
          </thead>
          <tbody>
            {QUANT_OHLC_BACKTEST.map((row) => (
              <tr key={row.strategy}>
                <th scope="row">{row.strategy}</th>
                <td className="mono">{row.horizon}</td>
                <td className="mono" style={{ color: 'var(--emerald)', fontWeight: 700 }}>{row.ret}</td>
                <td className="mono">{row.maxDd}</td>
                <td className="mono" style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>{row.sharpe}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{es ? row.verdictEs : row.verdictEn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ marginBlockStart: '1rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
        <Shield size={13} style={{ verticalAlign: 'middle', marginInlineEnd: '0.35rem' }} aria-hidden="true" />
        {es
          ? 'Divulgación de Cumplimiento: Resultados OHLC corresponden a backtests históricos con fines de investigación. PRIMEnergeia LLC opera únicamente capital propietario en IBKR (1x Spot & SGOV; sin permisos de ETP apalancados activos aún). No constituye oferta pública de valores.'
          : 'Compliance Disclosure: OHLC figures represent empirical historical backtest research. PRIMEnergeia LLC currently manages proprietary capital on IBKR (1x Spot equities & SGOV; leveraged ETP permissions not yet enabled). Not a public offering or retail investment advice.'}
      </p>
    </div>
  );
}

/* ==========================================================================
   5. GRANAS O2-EMITTING MATERIALS & PRIME POWER (#/granas-materials)
   ========================================================================== */
export function GranasMaterialsPage({ lang, onOpenOrder }) {
  const es = lang === 'es';
  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="eyebrow">
          <Layers size={14} aria-hidden="true" />
          SBU 2 &amp; SBU 3 · Photoelectrochemical Materials &amp; Clean Molecules
        </div>
        <h1 className="hero-title">
          {es ? 'Granas Sovereign™ (Panel Emisor de O₂) & PRIME Power (H₂ / NH₃)' : 'Granas Sovereign™ (O₂-Emitting Panel) & PRIME Power (H₂ / NH₃)'}
        </h1>
        <p className="hero-sub">
          {es
            ? 'Optimización bayesiana de lazo cerrado (SIBO GP · Matérn 5/2) para encapsulación solar WVTR/PIB, arquitecturas tándem Perovskita/Silicio acopladas a evolución fotoelectroquímica de oxígeno (OER) y síntesis flexible de amoníaco verde.'
            : 'Closed-loop Bayesian optimization (SIBO GP · Matérn 5/2) for ultra-low WVTR/PIB solar encapsulation, Perovskite/Silicon tandems coupled to photoelectrochemical oxygen evolution (OER), and flexible green ammonia synthesis.'}
        </p>
        <div className="cta-row">
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => onOpenOrder({ product: 'Granas Sovereign™ O₂ Panel / PRIME Power H₂ · R&D & IP Licensing' })}
          >
            {es ? 'Solicitar Dossier Técnico R&D / IP' : 'Request R&D / IP Technical Dossier'}
          </button>
        </div>
      </section>

      <GranasOxygenPanelCanvas lang={lang} />

      <div className="card-grid-2" style={{ marginBlockStart: '1.5rem' }}>
        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-gold">SBU 3 · PHOTOVOLTAICS &amp; OER</span>
              <span className="mono">28.98% BASE · 47.2% CEILING</span>
            </div>
            <h3>Granas Sovereign™ (SIBO GP · Matérn 5/2)</h3>
            <p style={{ marginBlockEnd: '1rem' }}>
              {es
                ? 'Modelado acoplado de difusión lateral de humedad en anillos PIB (Arrhenius 20–90 °C) y diseño fotoelectroquímico de superficies catalíticas emisoras de O₂ (2H₂O → O₂↑ + 4H⁺ + 4e⁻).'
                : 'Coupled 1D lateral moisture diffusion modeling in PIB edge seals (Arrhenius 20–90 °C) and photoelectrochemical design of anodic O₂-evolving catalytic interfaces (2H₂O → O₂↑ + 4H⁺ + 4e⁻).'}
            </p>
            <figure className="media-frame"><img src="/granas_asset.png" alt="Granas Tandem Architecture" loading="lazy" /></figure>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-emerald">SBU 2 · GREEN MOLECULES</span>
              <span className="mono">PEM + HABER-BOSCH</span>
            </div>
            <h3>PRIME Power™ (H₂ / NH₃)</h3>
            <p style={{ marginBlockEnd: '1rem' }}>
              {es
                ? 'Despacho industrial acoplado que arbitra volatilidad horaria de precios nodales PML para operar electrólisis PEM y síntesis flexible de amoníaco verde.'
                : 'Coupled industrial dispatch arbitraging hourly nodal LMP spreads to drive PEM electrolysis and flexible Haber-Bosch ammonia synthesis.'}
            </p>
            <figure className="media-frame"><img src="/h2_nh3_circuit_perfect.png" alt="PRIME Power H2 NH3 Synthesis Circuit" loading="lazy" /></figure>
          </div>
        </article>
      </div>
    </div>
  );
}

/* ==========================================================================
   6. SOVEREIGN STUDIO & INSTITUTIONAL DDQ (#/sovereign-studio)
   ========================================================================== */
export function SovereignStudioPage({ lang, onOpenOrder }) {
  const es = lang === 'es';
  const works = [
    { src: '/gallery/syren.jpg', title: 'SYREN × PYRAMIDS · SBU 9' },
    { src: '/gallery/midnight.jpg', title: 'MIDNIGHT STAR BOY · SBU 9' },
  ];

  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          Institutional Due Diligence (DDQ) · SBU 7 &amp; SBU 9
        </div>
        <h1 className="hero-title">
          {es ? 'Escrutinio Institucional (DDQ) & Sovereign Studio' : 'Institutional Due Diligence (DDQ) & Sovereign Studio'}
        </h1>
        <p className="hero-sub">
          {es
            ? 'Cada punto de verificación legal, bancaria y de custodia expuesto con transparencia total para comités de inversión, fondos y clientes corporativos, junto con nuestra división creativa interna.'
            : 'Every legal, banking, custody, and privacy checkpoint disclosed transparently for hedge-fund diligence committees and enterprise buyers, alongside our internal creative studio.'}
        </p>
        <div className="cta-row">
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => onOpenOrder({ product: 'Eureka Sovereign™ (LLC) · Institutional DDQ & IBKR Tear-Sheet' })}
          >
            {es ? 'Agendar Revisión DDQ Directa' : 'Schedule Direct DDQ Call'}
          </button>
        </div>
      </section>

      <div className="card-grid-2" style={{ marginBlockEnd: '2.25rem' }}>
        {DDQ_CHECKLIST.map((d) => (
          <article key={d.itemEn} className="sbu-card">
            <div>
              <div className="sbu-badge-row"><span className="pill-gold">VERIFIED DDQ CHECKPOINT</span></div>
              <h3 style={{ fontSize: '1.05rem' }}>{es ? d.itemEs : d.itemEn}</h3>
              <p>{es ? d.valEs : d.valEn}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="sec-head">
        <div>
          <div className="eyebrow">SBU 7 &amp; SBU 9 · Curated Gallery</div>
          <h2>{es ? 'Dirección Visual & Arquitectura de Marca' : 'Visual Direction & Brand Architecture'}</h2>
        </div>
      </div>

      <div className="gallery-grid">
        {works.map((w) => (
          <figure key={w.title} className="gallery-tile">
            <img src={w.src} alt={w.title} loading="lazy" />
            <figcaption>{w.title}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

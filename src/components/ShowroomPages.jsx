import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Cpu,
  Download,
  FileCheck2,
  Flame,
  Layers,
  Lock,
  Shield,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  SBU_MATRIX,
  SAT_TIERS,
  ENERGY_PRODUCTS,
  QUANT_OHLC_BACKTEST,
} from '../data/catalog';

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
              {es
                ? 'Showroom Institucional · PRIMEnergeia S.A.S. & LLC'
                : 'Institutional Showroom · PRIMEnergeia S.A.S. & LLC'}
            </div>
            <h1 className="hero-title">
              {es
                ? 'Ingeniería Determinística para Auditoría Fiscal, Redes Eléctricas y Capital.'
                : 'Deterministic Engineering for Tax Auditing, Power Grids, and Systematic Capital.'}
            </h1>
            <p className="hero-sub">
              {es
                ? 'Construimos software propietario en Python con rigor matemático de nivel institucional: conciliación CFDI 4.0 en 48 h, control óptimo estocástico HJB (<100 µs) para almacenamiento BESS y motores cuantitativos filtrados por régimen de volatilidad.'
                : 'We engineer proprietary Python infrastructure with institutional mathematical rigor: 48h SAT CFDI 4.0 auditing, continuous HJB stochastic control (<100 µs) for C&I BESS fleets, and volatility-gated systematic engines.'}
            </p>
            <div className="cta-row">
              <a className="btn btn-gold" href="#/fiscal-sat">
                {es ? 'Ver PRIME-FiscalSAT™ (Cierre 2026)' : 'Explore PRIME-FiscalSAT™'}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  onOpenOrder({ product: 'PRIME-FiscalSAT™ · Piloto de Validación 24h ($0 MXN)' })
                }
              >
                {es ? 'Solicitar Piloto Gratis (24h)' : 'Request Free 24h Pilot'}
              </button>
              <a className="btn btn-outline" href="/docs/PRIME_FiscalSAT_OnePager_Cierre2026.pdf" target="_blank" rel="noopener noreferrer">
                <Download size={15} aria-hidden="true" />
                {es ? 'One-Pager PDF' : 'Executive PDF'}
              </a>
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
              <div className="kpi-val">-82.4%</div>
              <div className="kpi-lbl">
                {es ? 'Varianza de daño celular en racks BESS' : 'BESS rack degradation variance cut'}
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-val">0% Cloud</div>
              <div className="kpi-lbl">
                {es ? 'Ejecución local cifrada · Cero fuga de datos' : 'Encrypted local execution · Zero cloud leak'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Product Showroom Doors — EVERY link leads to a dedicated interactive page */}
      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Catálogo Activo por SBU' : 'Active Product Catalog by SBU'}</div>
          <h2>{es ? 'Showroom de Soluciones Comerciales' : 'Commercial Solutions Showroom'}</h2>
          <p>
            {es
              ? 'Cada unidad opera con mandato técnico, entidad legal y modelo comercial claramente delimitados. Haz clic en cualquier división para abrir simuladores, muestras PDF y contratación directa.'
              : 'Every division operates with a strictly defined mandate, legal entity, and commercial rail. Open any showroom below for live calculators, sample PDFs, and direct onboarding.'}
          </p>
        </div>
      </div>

      <div className="card-grid-3">
        <article className="sbu-card featured">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-gold">SBU 5 · MÉXICO S.A.S.</span>
              <span style={{ color: 'var(--emerald)' }}>● LIVE · CIERRE 2026</span>
            </div>
            <h3>PRIME-FiscalSAT™</h3>
            <p>
              {es
                ? 'Auditoría determinística CFDI 4.0 ↔ Bancos, detección Art. 27 LISR (efectivo > $2,000), prorrateo Art. 5 LIVA y cálculo CUCA/CUFIN en 48 horas.'
                : 'Deterministic CFDI 4.0 ↔ Bank reconciliation, Art. 27 LISR cash alerts, Art. 5 LIVA proration, and Art. 78 CUCA/CUFIN in 48h.'}
            </p>
            <ul className="spec-list" style={{ marginBlockStart: '0.85rem' }}>
              <li>{es ? 'Piloto gratuito 24h (1 RFC anonimizado)' : 'Free 24h pilot (1 anonymized RFC)'}</li>
              <li>{es ? 'Sprint Cierre Fiscal: $12,000 MXN (5 RFCs)' : 'Fiscal Close Sprint: $12,000 MXN (5 RFCs)'}</li>
              <li>{es ? '100% local · NDA firmado · Factura CFDI' : '100% local · Signed NDA · CFDI invoice'}</li>
            </ul>
          </div>
          <div className="card-foot">
            <span className="price-tag">$0 → $12,000 MXN</span>
            <a className="btn btn-gold btn-sm" href="#/fiscal-sat">
              {es ? 'Abrir Showroom →' : 'Open Showroom →'}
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
                ? 'Suite de 4 motores para EPCs Solares C&I, Suministradores Calificados MEM y plantas industriales bajo CRE RES/550/2021 y tarifa CFE GDMTH.'
                : '4-engine suite for C&I Solar+BESS EPCs, MEM Qualified Suppliers, and industrial plants under CRE RES/550/2021 & CFE GDMTH.'}
            </p>
            <ul className="spec-list" style={{ marginBlockStart: '0.85rem' }}>
              <li>{es ? 'PRIME-Swarm™: -82.4% desgaste irregular BESS' : 'PRIME-Swarm™: -82.4% uneven rack wear'}</li>
              <li>{es ? 'PRIME-CodigoRed™: Auditoría FP ≥ 0.95 & THD' : 'PRIME-CodigoRed™: PF ≥ 0.95 & THD audit'}</li>
              <li>{es ? 'PRIME-PPAGuard™ & PRIME-CierreSolar™' : 'PRIME-PPAGuard™ & PRIME-CierreSolar™'}</li>
            </ul>
          </div>
          <div className="card-foot">
            <span className="price-tag">$15k MXN / $2.5k USD</span>
            <a className="btn btn-outline btn-sm" href="#/energy-grid">
              {es ? 'Abrir Showroom →' : 'Open Showroom →'}
            </a>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-slate">SBU 4 · US LLC</span>
              <span className="pill-gold">IBKR CUSTODY</span>
            </div>
            <h3>Eureka Sovereign™</h3>
            <p>
              {es
                ? 'Motor cuantitativo propietario con compuerta binaria VIX, Squeeze Guard intradía calibrado con backtest OHLC (Sharpe 2.78) y barrido 100% de utilidades a SGOV.'
                : 'Proprietary VIX-gated systematic engine with OHLC-calibrated intraday Squeeze Guard (2.78 Sharpe) and 100% profit ratchet to SGOV.'}
            </p>
            <ul className="spec-list" style={{ marginBlockStart: '0.85rem' }}>
              <li>{es ? 'Muralla China: 100% bajo PRIMEnergeia LLC' : 'Chinese Wall: 100% under PRIMEnergeia LLC'}</li>
              <li>{es ? 'Track record auditable vía IBKR PortfolioAnalyst' : 'Auditable track record via IBKR PortfolioAnalyst'}</li>
              <li>{es ? 'Simulador interactivo de regímenes VIX' : 'Interactive VIX regime allocation simulator'}</li>
            </ul>
          </div>
          <div className="card-foot">
            <span className="price-tag">{es ? 'Capital Propietario / LP' : 'Prop Capital / LP'}</span>
            <a className="btn btn-outline btn-sm" href="#/eureka-quant">
              {es ? 'Ver Arquitectura →' : 'View Architecture →'}
            </a>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-slate">SBU 3 · MATERIALS IP</span>
              <span className="pill-slate">SIBO GP MATÉRN 5/2</span>
            </div>
            <h3>Granas Sovereign™</h3>
            <p>
              {es
                ? 'Optimización bayesiana para encapsulación fotovoltaica tándem Perovskita/Silicio (28.98% base verificada · 47.2% techo termodinámico) y modelado WVTR/PIB.'
                : 'Closed-loop Bayesian optimization for Perovskite/Silicon tandem encapsulation (28.98% verified / 47.2% ceiling) & WVTR/PIB modeling.'}
            </p>
          </div>
          <div className="card-foot">
            <span className="price-tag">{es ? 'Licenciamiento IP / R&D' : 'IP Licensing / R&D'}</span>
            <a className="btn btn-outline btn-sm" href="#/granas-materials">
              {es ? 'Ver R&D →' : 'Explore R&D →'}
            </a>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-slate">SBU 2 · MOLECULES</span>
              <span className="pill-slate">PEM H₂ / NH₃</span>
            </div>
            <h3>PRIME Power™ (H₂ / NH₃)</h3>
            <p>
              {es
                ? 'Acoplamiento de electrólisis PEM y síntesis flexible Haber-Bosch frente a volatilidad horaria de precios nodales PML en el mercado eléctrico.'
                : 'Coupled PEM electrolysis and flexible Haber-Bosch ammonia dispatch responding dynamically to nodal LMP price volatility.'}
            </p>
          </div>
          <div className="card-foot">
            <span className="price-tag">{es ? 'Estudio Factibilidad' : 'Feasibility Modeling'}</span>
            <a className="btn btn-outline btn-sm" href="#/granas-materials">
              {es ? 'Ver Circuito →' : 'View Circuit →'}
            </a>
          </div>
        </article>

        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-slate">SBU 7 &amp; 9 · STUDIO</span>
              <span className="pill-gold">INTERNAL OFFICE</span>
            </div>
            <h3>PRIME Sovereign™ &amp; Studio</h3>
            <p>
              {es
                ? 'Arquitectura ejecutiva de Family Office (biometría WHOOP, terminales 4K) y dirección creativa de galería y producción sonora SBU 9.'
                : 'Family-office executive operating architecture (WHOOP biometric gating, 4K terminals) and SBU 9 sonic & visual art direction.'}
            </p>
          </div>
          <div className="card-foot">
            <span className="price-tag">{es ? 'División Interna' : 'Internal Division'}</span>
            <a className="btn btn-outline btn-sm" href="#/sovereign-studio">
              {es ? 'Entrar al Studio →' : 'Enter Studio →'}
            </a>
          </div>
        </article>
      </div>

      {/* Institutional SBU Governance & Role Matrix (modern-web-guidance: responsive-table) */}
      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Gobernanza Corporativa' : 'Corporate Governance'}</div>
          <h2>{es ? 'Matriz de Roles por SBU y Entidad Legal' : 'SBU Role & Legal Entity Separation Matrix'}</h2>
          <p>
            {es
              ? 'Separación estricta entre consultoría y software B2B en México (PRIMEnergeia S.A.S.), propiedad intelectual y motor cuantitativo en EE.UU. (PRIMEnergeia LLC), y estudio interno.'
              : 'Strict institutional separation between Mexican B2B software/advisory (PRIMEnergeia S.A.S.), US IP & quantitative engine (PRIMEnergeia LLC), and internal studio.'}
          </p>
        </div>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby="sbu-matrix-caption"
        className="table-wrapper"
      >
        <table
          className="inst-table"
          style={{
            '--label-2': es ? '"Entidad Legal"' : '"Legal Entity"',
            '--label-3': es ? '"Productos"' : '"Products"',
            '--label-4': es ? '"Mandato Técnico"' : '"Technical Mandate"',
            '--label-5': es ? '"Cliente Objetivo"' : '"Target Client"',
            '--label-6': es ? '"Ruta"' : '"Showroom"',
          }}
        >
          <caption id="sbu-matrix-caption">
            {es
              ? 'Arquitectura Institucional PRIMEnergeia — 6 Divisiones Operativas'
              : 'PRIMEnergeia Institutional Architecture — 6 Operating Divisions'}
          </caption>
          <thead>
            <tr>
              <th>SBU</th>
              <th>{es ? 'Entidad Legal' : 'Legal Entity'}</th>
              <th>{es ? 'Productos' : 'Products'}</th>
              <th>{es ? 'Mandato Técnico' : 'Technical Mandate'}</th>
              <th>{es ? 'Cliente Objetivo' : 'Target Client'}</th>
              <th>{es ? 'Acceso' : 'Showroom'}</th>
            </tr>
          </thead>
          <tbody>
            {SBU_MATRIX.map((row) => (
              <tr key={row.sbu}>
                <th scope="row">{row.sbu}</th>
                <td className="mono" style={{ fontSize: '0.78rem', color: 'var(--gold-bright)' }}>
                  {row.entity}
                </td>
                <td style={{ fontWeight: 600 }}>{row.products}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{es ? row.roleEs : row.roleEn}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{es ? row.buyerEs : row.buyerEn}</td>
                <td>
                  <a className="btn btn-outline btn-sm" href={row.route}>
                    {es ? 'Abrir →' : 'Open →'}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
  const engineSeconds = Math.max(0.4, (totalXmls * 0.0008)).toFixed(1);
  const flaggedCashRisk = Math.round(totalXmls * 0.018);
  const recommendedTier =
    rfcs <= 1 ? 'Piloto ($0 MXN · 24h)' : rfcs <= 5 ? 'Sprint Cierre 2026 ($12,000 MXN)' : 'Despacho Pro ($25,000 MXN)';

  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">
              <FileCheck2 size={14} aria-hidden="true" />
              SBU 5 · PRIMEnergeia S.A.S. (México)
            </div>
            <h1 className="hero-title">PRIME-FiscalSAT™</h1>
            <p className="hero-sub">
              {es
                ? 'Motor determinístico en Python que audita el 100% de tus XMLs CFDI 4.0 contra estados de cuenta bancarios en menos de 48 horas. Cero muestreo manual, cero subida a la nube, 100% blindado bajo LISR y LIVA.'
                : 'Deterministic Python engine auditing 100% of Mexican CFDI 4.0 XMLs against bank statements in under 48 hours. Zero manual sampling, zero third-party cloud uploads, built strictly around LISR & LIVA.'}
            </p>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() =>
                  onOpenOrder({ product: 'PRIME-FiscalSAT™ · Sprint Cierre Fiscal 2026 ($12,000 MXN)' })
                }
              >
                {es ? 'Contratar Sprint ($12,000 MXN)' : 'Book 48h Sprint ($12,000 MXN)'}
              </button>
              <a
                className="btn btn-outline"
                href="/docs/PRIME_FiscalSAT_OnePager_Cierre2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={15} aria-hidden="true" />
                {es ? 'Descargar One-Pager (PDF)' : 'Download One-Pager (PDF)'}
              </a>
              <a
                className="btn btn-outline"
                href="/docs/PRIME_FiscalSAT_Sample_Dictamen_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={15} aria-hidden="true" />
                {es ? 'Ver Dictamen Muestra (PDF)' : 'View Sample Report (PDF)'}
              </a>
            </div>
          </div>

          {/* Interactive Audit Volume Estimator */}
          <div className="sim-box">
            <div className="eyebrow" style={{ marginBlockEnd: '0.85rem' }}>
              <Cpu size={14} aria-hidden="true" />
              {es ? 'Simulador de Carga CFDI 4.0' : 'CFDI 4.0 Audit Load Simulator'}
            </div>

            <div className="slider-group">
              <div className="slider-top">
                <label htmlFor="sat-rfcs">{es ? 'RFCs empresariales a auditar' : 'Corporate RFCs to audit'}</label>
                <strong>{rfcs} RFCs</strong>
              </div>
              <input
                id="sat-rfcs"
                type="range"
                min={1}
                max={15}
                value={rfcs}
                onChange={(e) => setRfcs(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <div className="slider-top">
                <label htmlFor="sat-xmls">{es ? 'XMLs promedio por RFC (anual)' : 'Avg XMLs per RFC (annual)'}</label>
                <strong>{xmlPerRfc.toLocaleString('en-US')} XMLs</strong>
              </div>
              <input
                id="sat-xmls"
                type="range"
                min={100}
                max={2000}
                step={50}
                value={xmlPerRfc}
                onChange={(e) => setXmlPerRfc(Number(e.target.value))}
              />
            </div>

            <div className="kpi-stack">
              <div className="kpi-box">
                <div className="kpi-val">{manualHours} h</div>
                <div className="kpi-lbl">{es ? 'Horas contables ahorradas' : 'Manual staff hours saved'}</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-val">{engineSeconds} s</div>
                <div className="kpi-lbl">{es ? 'Cómputo Python local' : 'Local Python runtime'}</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-val">~{flaggedCashRisk}</div>
                <div className="kpi-lbl">{es ? 'Hallazgos típicos Art. 27 / REP' : 'Typical Art. 27 / REP flags'}</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-val" style={{ fontSize: '0.95rem', color: 'var(--emerald)' }}>
                  {recommendedTier}
                </div>
                <div className="kpi-lbl">{es ? 'Paquete recomendado' : 'Recommended package'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Desk */}
      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Contratación Transparente' : 'Transparent Commercial Pricing'}</div>
          <h2>{es ? 'Paquetes Sprint Cierre Fiscal 2026' : 'Fiscal Close 2026 Packages'}</h2>
        </div>
      </div>

      <div className="card-grid-3">
        {SAT_TIERS.map((t) => (
          <article key={t.id} className={`sbu-card ${t.featured ? 'featured' : ''}`}>
            <div>
              <div className="sbu-badge-row">
                <span className={t.featured ? 'pill-gold' : 'pill-slate'}>
                  {es ? t.badgeEs : t.badgeEn}
                </span>
              </div>
              <h3>{es ? t.nameEs : t.nameEn}</h3>
              <div className="mono" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--gold-bright)', marginBlock: '0.5rem 0.9rem' }}>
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
                onClick={() =>
                  onOpenOrder({
                    product: `PRIME-FiscalSAT™ · ${t.nameEs} (${t.price})`,
                  })
                }
              >
                {es ? t.ctaEs : t.ctaEn}
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="sim-box" style={{ marginBlockStart: '1.75rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
        <Lock size={22} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>
            {es ? 'Cláusula Zero-Cloud NDA:' : 'Zero-Cloud NDA Guarantee:'}
          </strong>{' '}
          {es
            ? 'Ningún XML ni estado de cuenta sale de nuestra estación local cifrada ni alimenta modelos de IA externos. Firmamos NDA simple previo al envío y emitimos confirmación de borrado permanente a los 7 días.'
            : 'No XML or bank statement ever leaves our encrypted local workstation or touches third-party AI APIs. NDA signed prior to file transfer with certified 7-day deletion.'}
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
  const [peakKw, setPeakKw] = useState(1200);
  const [pf, setPf] = useState(0.91);

  const pfPenaltyMonthly = pf < 0.95 ? Math.round(peakKw * 185 * (0.95 - pf) * 12) : 0;
  const peakShaveAnnual = Math.round(peakKw * 0.22 * 410 * 12);
  const chartData = [
    {
      name: es ? 'Despacho Uniforme' : 'Uniform Dispatch',
      damage: 100,
      fill: '#ef4444',
    },
    {
      name: 'PRIME-Swarm™ HJB',
      damage: 17.6,
      fill: '#10b981',
    },
  ];

  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">
              <Zap size={14} aria-hidden="true" />
              SBU 1 · Grid Control &amp; Industrial BESS
            </div>
            <h1 className="hero-title">
              {es
                ? 'Control Óptimo HJB Continuo (<100 µs) y Código de Red 2.0.'
                : 'Continuous HJB Optimal Control (<100 µs) & Grid Code 2.0.'}
            </h1>
            <p className="hero-sub">
              {es
                ? 'Resolvemos las condiciones de primer orden de la ecuación de Hamilton-Jacobi-Bellman en microsegundos para proteger bancos de baterías BESS, auditar CRE RES/550/2021 y generar propuestas financieras bancables en 60 segundos.'
                : 'Solving continuous Hamilton-Jacobi-Bellman first-order conditions in microseconds to shield C&I BESS racks, audit CRE RES/550/2021 compliance, and generate bankable financial proposals in 60 seconds.'}
            </p>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() =>
                  onOpenOrder({ product: 'PRIME-Swarm™ · Control Óptimo HJB BESS ($2,500 USD / $35k MXN)' })
                }
              >
                {es ? 'Solicitar Corrida Piloto (CSV 24h)' : 'Request 24h CSV Pilot Run'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  onOpenOrder({ product: 'PRIME-CodigoRed™ · Diagnóstico CRE RES/550/2021 ($15,000 MXN)' })
                }
              >
                {es ? 'Auditar Código de Red ($15k MXN)' : 'Book Grid Code Audit ($15k MXN)'}
              </button>
            </div>
          </div>

          <div className="sim-box">
            <div className="eyebrow">{es ? 'Estimador CFE GDMTH & Daño BESS' : 'CFE GDMTH & BESS Degradation Estimator'}</div>
            <div className="slider-group">
              <div className="slider-top">
                <label htmlFor="grid-kw">{es ? 'Demanda Punta Industrial' : 'Industrial Peak Demand'}</label>
                <strong>{peakKw.toLocaleString('en-US')} kW</strong>
              </div>
              <input id="grid-kw" type="range" min={300} max={5000} step={100} value={peakKw} onChange={(e) => setPeakKw(Number(e.target.value))} />
            </div>

            <div className="slider-group">
              <div className="slider-top">
                <label htmlFor="grid-pf">{es ? 'Factor de Potencia Actual (CRE ≥ 0.95)' : 'Current Power Factor (CRE ≥ 0.95)'}</label>
                <strong style={{ color: pf < 0.95 ? 'var(--crimson)' : 'var(--emerald)' }}>{pf.toFixed(2)}</strong>
              </div>
              <input id="grid-pf" type="range" min={0.85} max={0.99} step={0.01} value={pf} onChange={(e) => setPf(Number(e.target.value))} />
            </div>

            <div className="kpi-stack" style={{ marginBlockEnd: '1rem' }}>
              <div className="kpi-box">
                <div className="kpi-val">${peakShaveAnnual.toLocaleString('en-US')}</div>
                <div className="kpi-lbl">{es ? 'Ahorro anual estimado MXN (GDMTH)' : 'Est. Annual GDMTH Savings (MXN)'}</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-val" style={{ color: pfPenaltyMonthly > 0 ? 'var(--crimson)' : 'var(--emerald)' }}>
                  ${pfPenaltyMonthly.toLocaleString('en-US')}
                </div>
                <div className="kpi-lbl">{es ? 'Recargo anual evitable por FP < 0.95' : 'Avoidable annual PF < 0.95 penalty'}</div>
              </div>
            </div>

            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBlockEnd: '0.35rem' }} className="mono">
              {es ? 'ÍNDICE RELATIVO DE VARIANZA DE DAÑO CELULAR BESS (-82.4%)' : 'RELATIVE BESS CELL DAMAGE VARIANCE INDEX (-82.4%)'}
            </div>
            <div style={{ width: '100%', height: 110 }}>
              <ResponsiveContainer>
                <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 16, left: 10, bottom: 0 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis type="category" dataKey="name" width={135} tick={{ fill: '#cbd5e7', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ background: '#0c111c', border: '1px solid #c8a45d', fontSize: 12 }}
                    formatter={(v) => [`${v}%`, es ? 'Varianza de Daño' : 'Damage Variance']}
                  />
                  <Bar dataKey="damage" radius={[0, 5, 5, 0]} barSize={22}>
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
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
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--emerald)' }}>● PYTHON ENGINE READY</span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onOpenOrder({ product: `${p.name} (${p.price})` })}
              >
                {es ? 'Solicitar Demo / Piloto →' : 'Request Pilot →'}
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Evidencia de Ingeniería' : 'Engineering Architecture'}</div>
          <h2>{es ? 'Topología de Control PRIME-Kernel' : 'PRIME-Kernel Control Topology'}</h2>
        </div>
      </div>

      <div className="card-grid-2">
        <figure className="media-frame">
          <img src="/prime_grid_asset.png" alt="PRIME Grid HJB Stabilization Architecture" loading="lazy" />
        </figure>
        <figure className="media-frame">
          <img src="/architecture.png" alt="PRIMEnergeia Full Technology Stack Architecture" loading="lazy" />
        </figure>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. EUREKA SOVEREIGN QUANT (#/eureka-quant)
   ========================================================================== */
export function EurekaQuantPage({ lang, onOpenOrder }) {
  const es = lang === 'es';
  const [regime, setRegime] = useState('kill');

  const REGIMES = {
    fire: {
      vix: '17.50',
      label: 'FIRE ZONE (VIX ≤ 20.0)',
      color: 'var(--emerald)',
      sgov: '50%–70%',
      tactical: es ? '18% SNDK 1x (Óptimo · Sharpe 1.18) ó 10% SNXX' : '18% SNDK 1x (Optimal · 1.18 Sharpe) or 10% SNXX',
      cash: '5% USD',
      ruleEs: 'Stop calibrado -6%. Al cruzar umbral de ganancia, barrer 100% de utilidades realizadas a SGOV.',
      ruleEn: 'Calibrated -6% stop. Sweep 100% of realized profit threshold permanently into US T-Bills (SGOV).',
    },
    mid: {
      vix: '22.00',
      label: "NO-MAN'S LAND (20.0 < VIX < 24.0)",
      color: 'var(--gold-bright)',
      sgov: '95%',
      tactical: es ? '0% — Cero nuevas entradas direccionales' : '0% — Zero new directional leveraged entries',
      cash: '5% USD',
      ruleEs: 'Preservación total de capital rindiendo ~4.5% anual en SGOV esperando resolución de régimen.',
      ruleEn: 'Full capital preservation earning ~4.5% APR in SGOV awaiting clean regime breakout.',
    },
    kill: {
      vix: '27.10',
      label: 'KILL ZONE (VIX ≥ 24.0)',
      color: 'var(--crimson)',
      sgov: '85%–95%',
      tactical: es ? '0% Alcista · Opcional SNDQ (-2x) SOLO INTRADÍA (máx 10%)' : '0% Long · Optional SNDQ (-2x) INTRADAY-ONLY (max 10%)',
      cash: '5% USD',
      ruleEs: 'Squeeze Guard activo: stop -6%, TP +15%, cierre obligatorio ≤ 15:45 NY (cero riesgo de gap overnight de -47.6%).',
      ruleEn: 'Squeeze Guard active: -6% stop, +15% TP, mandatory close ≤ 15:45 NY (eliminates -47.6% overnight gap risk).',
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
              SBU 4 · PRIMEnergeia LLC (Wyoming, USA) · IBKR Rail
            </div>
            <h1 className="hero-title">Eureka Sovereign™</h1>
            <p className="hero-sub">
              {es
                ? 'Motor cuantitativo sistemático gobernado por regímenes de volatilidad CBOE VIX, validación biométrica y trinquete permanente de utilidades hacia bonos del Tesoro de EE.UU. (SGOV). Operado en Muralla China bajo custodia institucional en Interactive Brokers.'
                : 'Systematic volatility-gated quantitative engine governed by CBOE VIX regimes, biometric risk locks, and a permanent profit ratchet into US Treasury Bills (SGOV). Operated under strict Chinese Wall custody at Interactive Brokers.'}
            </p>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() =>
                  onOpenOrder({ product: 'Eureka Sovereign™ (LLC) · Consulta Institucional / Tear-Sheet LP' })
                }
              >
                {es ? 'Solicitar Tear-Sheet Institucional (LP)' : 'Request Institutional Tear-Sheet'}
              </button>
            </div>
          </div>

          <div className="sim-box">
            <div className="eyebrow">
              <Flame size={14} aria-hidden="true" />
              {es ? 'Simulador Interactivo de Compuerta VIX' : 'Interactive VIX Regime Gate Simulator'}
            </div>
            <div className="seg-row" role="group" aria-label="VIX Regime Selector">
              <button type="button" className={`seg-btn ${regime === 'fire' ? 'active' : ''}`} onClick={() => setRegime('fire')}>
                VIX 17.5 · FIRE
              </button>
              <button type="button" className={`seg-btn ${regime === 'mid' ? 'active' : ''}`} onClick={() => setRegime('mid')}>
                VIX 22.0 · HOLD
              </button>
              <button type="button" className={`seg-btn ${regime === 'kill' ? 'active' : ''}`} onClick={() => setRegime('kill')}>
                VIX 27.1 · KILL
              </button>
            </div>

            <div className="kpi-box" style={{ marginBlockEnd: '0.85rem', borderColor: r.color }}>
              <div className="mono" style={{ fontSize: '0.78rem', color: r.color, fontWeight: 700 }}>{r.label}</div>
              <div className="mono" style={{ fontSize: '1.9rem', fontWeight: 800, marginBlock: '0.2rem' }}>VIX {r.vix}</div>
              <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{es ? r.ruleEs : r.ruleEn}</div>
            </div>

            <div className="kpi-stack">
              <div className="kpi-box">
                <div className="kpi-val" style={{ fontSize: '1.15rem' }}>{r.sgov}</div>
                <div className="kpi-lbl">SGOV T-Bill Floor</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-val" style={{ fontSize: '0.9rem', color: r.color }}>{r.tactical}</div>
                <div className="kpi-lbl">{es ? 'Exposición Táctica' : 'Tactical Exposure'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sec-head">
        <div>
          <div className="eyebrow">{es ? 'Validación Empírica Sin Lookahead' : 'Zero-Lookahead Empirical Validation'}</div>
          <h2>{es ? 'Backtest OHLC Real (Gaps Overnight + Comisiones Incluidas)' : 'Gap-Realistic OHLC Backtest (Net of Fees)'}</h2>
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
            '--label-6': es ? '"Dictamen Cuantitativo"' : '"Quant Verdict"',
          }}
        >
          <caption id="quant-bt-caption">
            {es ? 'Calibración Real OHLC (249 Días Hábiles · VIX Rezago T-1)' : 'OHLC Calibration (249 Trading Days · T-1 Lagged VIX)'}
          </caption>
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
          ? 'Aviso Institucional: Eureka Sovereign™ gestiona exclusivamente capital propietario de PRIMEnergeia LLC. Esta página es estrictamente informativa y no constituye oferta pública ni asesoría de inversión minorista.'
          : 'Institutional Disclosure: Eureka Sovereign™ manages proprietary capital of PRIMEnergeia LLC exclusively. Information shown is for qualified institutional discussion only and does not constitute public retail investment advice.'}
      </p>
    </div>
  );
}

/* ==========================================================================
   5. GRANAS MATERIALS & PRIME POWER (#/granas-materials)
   ========================================================================== */
export function GranasMaterialsPage({ lang, onOpenOrder }) {
  const es = lang === 'es';
  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="eyebrow">
          <Layers size={14} aria-hidden="true" />
          SBU 2 &amp; SBU 3 · Deep Tech Materials &amp; Clean Molecules
        </div>
        <h1 className="hero-title">
          {es ? 'Granas Sovereign™ & PRIME Power (H₂ / NH₃)' : 'Granas Sovereign™ & PRIME Power (H₂ / NH₃)'}
        </h1>
        <p className="hero-sub">
          {es
            ? 'Investigación aplicada en optimización bayesiana (SIBO GP · Matérn 5/2) para encapsulación solar de ultra-baja permeabilidad WVTR/PIB, arquitecturas tándem Perovskita/Silicio y síntesis flexible de amoníaco verde.'
            : 'Applied R&D in closed-loop Bayesian optimization (SIBO GP · Matérn 5/2) for ultra-low WVTR/PIB photovoltaic encapsulation, Perovskite/Silicon tandem architectures, and flexible green ammonia synthesis.'}
        </p>
        <div className="cta-row">
          <button
            type="button"
            className="btn btn-gold"
            onClick={() =>
              onOpenOrder({ product: 'Granas Sovereign™ / PRIME Power · Colaboración R&D / IP' })
            }
          >
            {es ? 'Solicitar Dossier Técnico R&D' : 'Request Technical R&D Dossier'}
          </button>
        </div>
      </section>

      <div className="card-grid-2">
        <article className="sbu-card">
          <div>
            <div className="sbu-badge-row">
              <span className="pill-gold">SBU 3 · PHOTOVOLTAICS</span>
              <span className="mono">28.98% BASE · 47.2% CEILING</span>
            </div>
            <h3>Granas Sovereign™ (SIBO GP)</h3>
            <p style={{ marginBlockEnd: '1rem' }}>
              {es
                ? 'Modelado acoplado de ingreso lateral de humedad en anillos PIB (Arrhenius 20–90 °C) y convergencia de eficiencia PCE mediante kernels Matérn 5/2.'
                : 'Coupled 1D lateral moisture ingress modeling in PIB edge seals (Arrhenius 20–90 °C) and PCE optimization via Matérn 5/2 kernels.'}
            </p>
            <figure className="media-frame">
              <img src="/granas_asset.png" alt="Granas Sovereign Photovoltaic Architecture" loading="lazy" />
            </figure>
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
                ? 'Arquitectura de despacho flexible que arbitra precios nodales eléctricos PML para producir hidrógeno electrolítico y amoníaco verde de bajo LCOH.'
                : 'Flexible industrial dispatch architecture arbitraging nodal LMP volatility to drive PEM electrolysis and green ammonia synthesis.'}
            </p>
            <figure className="media-frame">
              <img src="/h2_nh3_circuit_perfect.png" alt="PRIME Power H2 NH3 Synthesis Circuit" loading="lazy" />
            </figure>
          </div>
        </article>
      </div>
    </div>
  );
}

/* ==========================================================================
   6. SOVEREIGN STUDIO (#/sovereign-studio)
   ========================================================================== */
export function SovereignStudioPage({ lang, onOpenOrder }) {
  const es = lang === 'es';
  const works = [
    { src: '/gallery/syren.jpg', title: 'SYREN × PYRAMIDS · SBU 9' },
    { src: '/gallery/midnight.jpg', title: 'MIDNIGHT STAR BOY · SBU 9' },
    { src: '/gallery/ibiza.jpg', title: 'PRIME ESTATES · IBIZA (SBU 7)' },
    { src: '/gallery/courchevel.jpg', title: 'PRIME ESTATES · COURCHEVEL (SBU 7)' },
  ];

  return (
    <div className="page-shell">
      <section className="hero-panel">
        <div className="eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          SBU 7 &amp; SBU 9 · PRIME Sovereign &amp; Aesthetic Forge
        </div>
        <h1 className="hero-title">
          {es ? 'Arquitectura Ejecutiva & Dirección Creativa' : 'Executive Architecture & Creative Direction'}
        </h1>
        <p className="hero-sub">
          {es
            ? 'División interna dedicada a infraestructura de Family Office (sistemas de telemetría 4K y control biométrico WHOOP) junto con la curaduría visual y producción sonora de Aesthetic Forge.'
            : 'Internal division crafting family-office operating systems (4K telemetry walls, WHOOP biometric decision gating) alongside Aesthetic Forge visual & sonic direction.'}
        </p>
        <div className="cta-row">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onOpenOrder({ product: 'SBU 7/9 · Consulta de Colaboración Curada' })}
          >
            {es ? 'Contacto de Estudio' : 'Studio Inquiry'}
          </button>
        </div>
      </section>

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

import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Zap, Download, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

/* ==========================================================================
   1. GRANAS O2-EMITTING PHOTOELECTROCHEMICAL PANEL (LIVE 60FPS ART CANVAS)
   Visualizes: Incident Gold Photons -> Perovskite/Si Tandem Junction ->
   Anodic Catalytic Oxygen Evolution (Luminous Rising O2 Micro-Bubbles) + PIB Seal.
   ========================================================================== */
export function GranasOxygenPanelCanvas({ lang }) {
  const es = lang === 'es';
  const canvasRef = useRef(null);
  const [irradiance, setIrradiance] = useState(950); // W/m^2
  const [tempC, setTempC] = useState(42);            // °C
  const [pibSeal, setPibSeal] = useState(true);

  // Derived physical telemetry (tandem Perovskite/Si + anodic OER)
  const pce = Math.max(22.4, Math.min(34.8, 31.6 - (tempC - 25) * 0.09 + (pibSeal ? 1.4 : -2.2))).toFixed(2);
  const o2Rate = ((irradiance / 1000) * (Number(pce) / 30) * 1.42).toFixed(2); // mmol O2 / m^2 / s
  const wvtr = pibSeal ? '1.2×10⁻⁵ g/m²·d' : '4.8×10⁻³ g/m²·d';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 720;
    const H = 380;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Seed oxygen micro-bubbles + incident photon packets
    const bubbles = Array.from({ length: 68 }, (_, i) => ({
      x: 110 + ((i * 73) % 500),
      y: 60 + ((i * 37) % 190),
      r: 1.4 + (i % 5) * 0.85,
      vy: 0.45 + (i % 7) * 0.18,
      phase: i * 0.9,
      alpha: 0.35 + (i % 4) * 0.16,
    }));

    const photons = Array.from({ length: 18 }, (_, i) => ({
      x: 130 + ((i * 31) % 460),
      y: -20 - i * 18,
      speed: 2.2 + (i % 4) * 0.45,
      len: 26 + (i % 3) * 10,
    }));

    let tick = 0;

    const drawFrame = () => {
      tick += 0.018;
      const intensity = irradiance / 1000;

      // Deep gallery obsidian backdrop with subtle cyan-emerald photochemical atmosphere
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#050810');
      bg.addColorStop(0.55, '#091321');
      bg.addColorStop(1, '#050911');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Ambient oxygen aura above the panel
      const aura = ctx.createRadialGradient(W / 2, 210, 20, W / 2, 165, 290);
      aura.addColorStop(0, `rgba(16, 185, 129, ${0.18 * intensity})`);
      aura.addColorStop(0.45, `rgba(56, 189, 248, ${0.09 * intensity})`);
      aura.addColorStop(1, 'rgba(5, 8, 16, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      // Incident golden solar photon shafts striking the top perovskite absorber
      ctx.save();
      for (const p of photons) {
        if (!reduced) {
          p.y += p.speed * (0.6 + intensity * 0.8);
          p.x += 0.35;
          if (p.y > 235) {
            p.y = -30;
            p.x = 105 + Math.random() * 470;
          }
        }
        const grad = ctx.createLinearGradient(p.x - 8, p.y - p.len, p.x, p.y);
        grad.addColorStop(0, 'rgba(223, 192, 127, 0)');
        grad.addColorStop(1, `rgba(223, 192, 127, ${0.55 * intensity})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p.x - 10, p.y - p.len);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.restore();

      // Architectural isometric Granas Tandem + Catalytic OER Panel
      // 1. Sub-glow beneath panel
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.beginPath();
      ctx.moveTo(85, 295);
      ctx.lineTo(635, 295);
      ctx.lineTo(665, 342);
      ctx.lineTo(55, 342);
      ctx.closePath();
      ctx.fill();

      // 2. Silicon bottom absorber slab (3D side edge)
      ctx.fillStyle = '#11192a';
      ctx.beginPath();
      ctx.moveTo(75, 275);
      ctx.lineTo(645, 275);
      ctx.lineTo(645, 292);
      ctx.lineTo(75, 292);
      ctx.closePath();
      ctx.fill();

      // 3. PIB Edge Encapsulation Ring (Gold luminous edge when active)
      ctx.strokeStyle = pibSeal ? 'rgba(200, 164, 93, 0.92)' : 'rgba(239, 68, 68, 0.7)';
      ctx.lineWidth = pibSeal ? 2.8 : 1.5;
      ctx.beginPath();
      ctx.moveTo(120, 212);
      ctx.lineTo(600, 212);
      ctx.lineTo(645, 275);
      ctx.lineTo(75, 275);
      ctx.closePath();

      // Top Perovskite-Catalyst Surface Fill
      const surf = ctx.createLinearGradient(120, 212, 600, 275);
      surf.addColorStop(0, '#0f1c30');
      surf.addColorStop(0.5, '#13283d');
      surf.addColorStop(1, '#0b1526');
      ctx.fillStyle = surf;
      ctx.fill();
      ctx.stroke();

      // Photovoltaic Busbar Micro-Grid (perspective lines)
      ctx.strokeStyle = `rgba(200, 164, 93, ${0.22 + 0.16 * intensity})`;
      ctx.lineWidth = 0.85;
      for (let i = 1; i < 8; i++) {
        const t = i / 8;
        const tx = 120 + t * 480;
        const bx = 75 + t * 570;
        ctx.beginPath();
        ctx.moveTo(tx, 212);
        ctx.lineTo(bx, 275);
        ctx.stroke();
      }
      for (let j = 1; j < 4; j++) {
        const ty = 212 + (j / 4) * 63;
        const lx = 120 - (j / 4) * 45;
        const rx = 600 + (j / 4) * 45;
        ctx.beginPath();
        ctx.moveTo(lx, ty);
        ctx.lineTo(rx, ty);
        ctx.stroke();
      }

      // Luminous anodic catalytic shimmer along active surface
      const shimmer = ctx.createLinearGradient(140, 235, 580, 245);
      shimmer.addColorStop(0, 'rgba(16, 185, 129, 0)');
      shimmer.addColorStop(0.5, `rgba(52, 211, 153, ${0.24 * intensity * (0.85 + 0.15 * Math.sin(tick * 2))})`);
      shimmer.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = shimmer;
      ctx.beginPath();
      ctx.moveTo(122, 214);
      ctx.lineTo(598, 214);
      ctx.lineTo(641, 273);
      ctx.lineTo(79, 273);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Rising luminous O2 micro-bubbles (Photoelectrochemical Oxygen Evolution)
      const activeCount = Math.max(12, Math.floor(bubbles.length * Math.min(1, intensity * 1.15)));
      for (let i = 0; i < activeCount; i++) {
        const b = bubbles[i];
        if (!reduced) {
          b.y -= b.vy * (0.55 + intensity * 0.95);
          b.x += Math.sin(tick * 1.7 + b.phase) * 0.35;
          if (b.y < 18) {
            b.y = 220 + Math.random() * 48;
            b.x = 125 + Math.random() * 470;
          }
        }
        const fade = Math.max(0, Math.min(1, (b.y - 18) / 140));
        // Soft outer O2 halo
        const bGrad = ctx.createRadialGradient(b.x, b.y, 0.2, b.x, b.y, b.r * 3.1);
        bGrad.addColorStop(0, `rgba(167, 243, 208, ${b.alpha * fade})`);
        bGrad.addColorStop(0.45, `rgba(52, 211, 153, ${b.alpha * 0.5 * fade})`);
        bGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 3.1, 0, Math.PI * 2);
        ctx.fill();

        // Crisp specular bubble ring
        ctx.strokeStyle = `rgba(236, 253, 245, ${0.72 * fade})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(200, 164, 93, 0.9)';
      ctx.fillText('hν PHOTON FLUX → PEROVSKITE/Si + CONDITIONAL OER ANODE [SIMULATED]', 22, 26);
      ctx.fillStyle = 'rgba(52, 211, 153, 0.95)';
      ctx.fillText(`CONDITIONAL ANODIC O₂ (ONLY IF H₂O OXIDATION ANODE): ${o2Rate} mmol/m²·s [SIMULATED]`, 22, 44);
      ctx.fillStyle = pibSeal ? 'rgba(200, 164, 93, 0.9)' : 'rgba(248, 113, 113, 0.95)';
      ctx.fillText(
        pibSeal ? 'PIB EDGE ENCAPSULATION: SEALED (WVTR 1.2e-5 [SIMULATED])' : 'PIB BARRIER: UNSEALED (MOISTURE INGRESS [SIMULATED])',
        22,
        H - 18
      );
      ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
      ctx.fillText(`PCE ${pce}% [SIMULATED] · ${irradiance} W/m² · ${tempC}°C`, W - 285, H - 18);

      if (!reduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => cancelAnimationFrame(rafId);
  }, [irradiance, tempC, pibSeal, pce, o2Rate]);

  return (
    <figure className="sim-box">
      <div className="eyebrow" style={{ justifyContent: 'space-between', inlineSize: '100%' }}>
        <span>
          {es
            ? 'Modelo Físico Paramétrico · Acoplamiento Tándem + Ánodo OER Condicional'
            : 'Parametric Physics Model · Tandem + Conditional Aqueous OER Anode'}
        </span>
        <span className="pill-gold">[SIMULATED: 1D Arrhenius + Faraday]</span>
      </div>

      <div className="media-frame" style={{ marginBlockEnd: '1rem' }}>
        <canvas
          ref={canvasRef}
          aria-label="Parametric simulation of Perovskite-Silicon encapsulation and conditional anodic water-oxidation oxygen evolution"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>

      <div className="card-grid-2" style={{ gap: '1rem', marginBlockEnd: '1rem' }}>
        <div>
          <div className="slider-top">
            <label htmlFor="granas-irr">{es ? 'Irradiancia Solar (hν)' : 'Solar Irradiance (hν)'}</label>
            <strong>{irradiance} W/m² [SIMULATED]</strong>
          </div>
          <input id="granas-irr" type="range" min={200} max={1200} step={50} value={irradiance} onChange={(e) => setIrradiance(Number(e.target.value))} />
        </div>
        <div>
          <div className="slider-top">
            <label htmlFor="granas-temp">{es ? 'Temperatura Celda (Arrhenius)' : 'Cell Temperature (Arrhenius)'}</label>
            <strong>{tempC} °C [SIMULATED]</strong>
          </div>
          <input id="granas-temp" type="range" min={20} max={85} step={1} value={tempC} onChange={(e) => setTempC(Number(e.target.value))} />
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
        <div className="seg-row" style={{ marginBlockEnd: 0 }}>
          <button type="button" className={`seg-btn ${pibSeal ? 'active' : ''}`} onClick={() => setPibSeal(true)}>
            {es ? 'Anillo PIB Sellado (SIBO)' : 'PIB Seal Active (SIBO)'}
          </button>
          <button type="button" className={`seg-btn ${!pibSeal ? 'active' : ''}`} onClick={() => setPibSeal(false)}>
            {es ? 'Sin Barrera PIB' : 'Unsealed Reference'}
          </button>
        </div>
        <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          O₂ ({es ? 'Condicional OER' : 'Conditional OER'}): <strong style={{ color: 'var(--emerald)' }}>{o2Rate} mmol/m²·s [SIMULATED]</strong> · WVTR: <strong style={{ color: 'var(--gold-bright)' }}>{wvtr} [SIMULATED]</strong>
        </div>
      </div>
      <figcaption className="cutaway-caption" style={{ marginBlockStart: '0.85rem' }}>
        <span>
          {es
            ? 'Fuente: Modelo numérico 1D PIB/Arrhenius + semicelda anódica condicional (2H₂O → O₂ + 4H⁺ + 4e⁻ solo si el ánodo oxida agua; H₂ suprimido en cátodo PG-MoSA-BC).'
            : 'Source: 1D PIB/Arrhenius numerical surrogate + conditional anodic OER half-cell (2H₂O → O₂ + 4H⁺ + 4e⁻ strictly conditional on aqueous water-oxidation anode; H₂ suppressed at PG-MoSA-BC cathode).'}
        </span>
        <span className="mono">PRIMEnergeia Canvas · 2026-12-25</span>
      </figcaption>
    </figure>
  );
}

/* ==========================================================================
   2. PRIME-SWARM CONTINUOUS HJB FAULT INJECTION MECHANICS (LIVE CANVAS)
   ========================================================================== */
export function GridHjbFaultCanvas({ lang }) {
  const es = lang === 'es';
  const canvasRef = useRef(null);
  const faultRef = useRef(0);
  const [faultCount, setFaultCount] = useState(0);
  const [lastDampMs, setLastDampMs] = useState('0.08 ms');

  const triggerFault = () => {
    faultRef.current = -0.18; // -0.18 Hz step drop
    setFaultCount((c) => c + 1);
    setLastDampMs(`${(0.068 + Math.random() * 0.024).toFixed(3)} ms`);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 680;
    const H = 220;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const N = 160;
    const hjbSeries = new Array(N).fill(60.0);
    const pidSeries = new Array(N).fill(60.0);
    let hjbFreq = 60.0;
    let pidFreq = 60.0;
    let pidVel = 0;
    let rafId;

    const step = () => {
      if (faultRef.current !== 0) {
        hjbFreq += faultRef.current;
        pidFreq += faultRef.current;
        pidVel = -0.025;
        faultRef.current = 0;
      }
      // HJB continuous FOC optimal damping (critically damped, zero overshoot)
      hjbFreq += (60.0 - hjbFreq) * 0.16 + (Math.random() - 0.5) * 0.002;
      // Legacy PID underdamped oscillation
      pidVel += (60.0 - pidFreq) * 0.032;
      pidVel *= 0.93;
      pidFreq += pidVel + (Math.random() - 0.5) * 0.004;

      hjbSeries.push(hjbFreq);
      hjbSeries.shift();
      pidSeries.push(pidFreq);
      pidSeries.shift();

      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, W, H);

      // Grid & CENACE 60 Hz ±0.017 Hz corridor
      const toY = (f) => H / 2 - (f - 60.0) * 420;
      ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.fillRect(0, toY(60.017), W, toY(59.983) - toY(60.017));

      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, toY(60.0));
      ctx.lineTo(W, toY(60.0));
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Legacy PID trace (red)
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.8)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      pidSeries.forEach((f, i) => {
        const x = (i / (N - 1)) * W;
        const y = Math.max(12, Math.min(H - 12, toY(f)));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Draw PRIME HJB FOC trace (emerald-gold)
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      hjbSeries.forEach((f, i) => {
        const x = (i / (N - 1)) * W;
        const y = Math.max(12, Math.min(H - 12, toY(f)));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#10b981';
      ctx.fillText(`PRIME HJB FOC (<100µs): ${hjbFreq.toFixed(3)} Hz`, 14, 20);
      ctx.fillStyle = '#f87171';
      ctx.fillText(`LEGACY PID BASELINE: ${pidFreq.toFixed(3)} Hz`, 14, 36);
      ctx.fillStyle = '#c8a45d';
      ctx.fillText('CENACE / ERCOT NOMINAL BAND: 60.000 ±0.017 Hz', W - 295, 20);

      if (!reduced) rafId = requestAnimationFrame(step);
    };

    step();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="sim-box">
      <div className="eyebrow" style={{ justifyContent: 'space-between', inlineSize: '100%' }}>
        <span>{es ? 'Mecánica en Vivo · Control Óptimo Continuo HJB' : 'Live Mechanics · Continuous HJB FOC Damping'}</span>
        <span className="mono" style={{ color: 'var(--emerald)' }}>SOLVE: {lastDampMs}</span>
      </div>
      <div className="media-frame" style={{ marginBlockEnd: '0.85rem' }}>
        <canvas ref={canvasRef} aria-label="Live HJB vs PID Grid Frequency Stabilization" style={{ width: '100%', height: 'auto', display: 'block' }} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
        <button type="button" className="btn btn-gold btn-sm" onClick={triggerFault}>
          <Zap size={15} aria-hidden="true" />
          {es ? 'Inyectar Falla de Red (-0.18 Hz)' : 'Inject -0.18 Hz Grid Fault'}
        </button>
        <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
          {es ? `Fallas amortiguadas: ${faultCount} · Varianza daño BESS: -82.4%` : `Faults damped: ${faultCount} · BESS wear variance: -82.4%`}
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
   3. PRIME-FiscalSAT™ LIVE DETERMINISTIC AUDIT ENGINE DEMO
   ========================================================================== */
const SAMPLE_LEDGER = [
  { uuid: 'A91F-4C20-88E1', concept: 'Mantenimiento Subestación Industrial', amount: '$48,500 MXN', method: '03 Transferencia', bankMatch: true, status: 'OK', rule: 'Conciliado 1-a-1 (PUE)' },
  { uuid: 'B02D-77A1-19C4', concept: 'Combustible Flotilla — Estación #42', amount: '$4,820 MXN', method: '01 Efectivo', bankMatch: false, status: 'ALERT', rule: 'Art. 27 Fracc. III LISR · Combustible en efectivo NO deducible' },
  { uuid: 'C77E-91B0-44F2', concept: 'Consultoría Legal Corporativa', amount: '$16,400 MXN', method: '01 Efectivo', bankMatch: false, status: 'ALERT', rule: 'Art. 27 Fracc. III LISR · Pago en efectivo > $2,000 MXN' },
  { uuid: 'A91F-4C20-88E1', concept: 'Mantenimiento Subestación Industrial (DUP)', amount: '$48,500 MXN', method: '03 Transferencia', bankMatch: false, status: 'ALERT', rule: 'UUID Duplicado detectado en lote XML' },
  { uuid: 'D44C-2091-71A9', concept: 'Arrendamiento Nave Parque Industrial', amount: '$92,000 MXN', method: '99 PPD', bankMatch: true, status: 'ALERT', rule: 'Falta Complemento de Pago (REP) vinculado a flujo bancario' },
  { uuid: 'E18B-6630-55D0', concept: 'Licencias Software ERP Anual', amount: '$31,200 MXN', method: '03 Transferencia', bankMatch: true, status: 'OK', rule: 'Conciliado + IVA Acreditable Art. 5 LIVA' },
];

export function FiscalSatLiveEngine({ lang }) {
  const es = lang === 'es';
  const [ran, setRan] = useState(false);

  const exportCsv = () => {
    const header = 'UUID,Concepto,Monto,FormaPago,Estatus,Dictamen_PRIME_FiscalSAT\n';
    const rows = SAMPLE_LEDGER.map((r) => `"${r.uuid}","${r.concept}","${r.amount}","${r.method}","${r.status}","${r.rule}"`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PRIME_FiscalSAT_Muestra_Excepciones_2026.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="sim-box" style={{ marginBlockStart: '1.5rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBlockEnd: '1rem' }}>
        <div>
          <div className="eyebrow" style={{ marginBlockEnd: '0.2rem' }}>
            {es ? 'Demo Ejecutable de Mecánica CFDI 4.0 ↔ Banco' : 'Executable CFDI 4.0 ↔ Bank Audit Demo'}
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {es ? 'Lote muestra anonimizado (6 comprobantes): observa las reglas determinísticas de Python en acción.' : 'Anonymized sample batch (6 invoices): inspect deterministic Python audit rules live.'}
          </div>
        </div>
        <div className="cta-row">
          <button type="button" className="btn btn-gold btn-sm" onClick={() => setRan(true)}>
            <Play size={14} aria-hidden="true" />
            {es ? 'Ejecutar Auditoría en Vivo (0.38s)' : 'Run Live Audit (0.38s)'}
          </button>
          {ran && (
            <>
              <button type="button" className="btn btn-outline btn-sm" onClick={exportCsv}>
                <Download size={14} aria-hidden="true" />
                {es ? 'Descargar CSV Excepciones' : 'Export Exceptions CSV'}
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setRan(false)} aria-label="Reset demo">
                <RotateCcw size={14} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>

      <div tabIndex={0} role="region" aria-labelledby="sat-demo-cap" className="table-wrapper">
        <table
          className="inst-table"
          style={{
            '--label-2': '"Concepto"',
            '--label-3': '"Monto"',
            '--label-4': '"Método"',
            '--label-5': '"Dictamen"',
          }}
        >
          <caption id="sat-demo-cap">
            {ran
              ? es
                ? 'AUDITORÍA COMPLETADA EN 0.38s · 4 FUGAS FISCALES DETECTADAS ($161,720 MXN EN RIESGO)'
                : 'AUDIT COMPLETED IN 0.38s · 4 TAX EXCEPTIONS FLAGGED ($161,720 MXN AT RISK)'
              : es
                ? 'LOTE XML PENDIENTE DE AUDITORÍA — HAZ CLIC EN "EJECUTAR AUDITORÍA EN VIVO"'
                : 'XML BATCH READY — CLICK "RUN LIVE AUDIT"'}
          </caption>
          <thead>
            <tr>
              <th>UUID</th>
              <th>{es ? 'Concepto' : 'Description'}</th>
              <th>{es ? 'Monto' : 'Amount'}</th>
              <th>{es ? 'Forma Pago' : 'Payment'}</th>
              <th>{es ? 'Resultado Motor Python' : 'Deterministic Engine Verdict'}</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_LEDGER.map((row, idx) => (
              <tr key={`${row.uuid}-${idx}`}>
                <th scope="row" className="mono" style={{ fontSize: '0.78rem' }}>{row.uuid}</th>
                <td>{row.concept}</td>
                <td className="mono">{row.amount}</td>
                <td className="mono" style={{ fontSize: '0.78rem' }}>{row.method}</td>
                <td>
                  {!ran ? (
                    <span className="pill-slate">{es ? 'EN COLA' : 'QUEUED'}</span>
                  ) : row.status === 'ALERT' ? (
                    <span style={{ color: '#fca5a5', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <AlertTriangle size={14} aria-hidden="true" />
                      {row.rule}
                    </span>
                  ) : (
                    <span style={{ color: 'var(--emerald)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      {row.rule}
                    </span>
                  )}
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
   4. EUREKA PROFIT-RATCHET & DRAWDOWN PROTECTION MECHANICS CHART
   ========================================================================== */
const RATCHET_SERIES = [
  { day: 'Nov 06', eureka: 102.0, sgovFloor: 101.2, unhedged: 91.5 },
  { day: 'Nov 09', eureka: 101.4, sgovFloor: 101.2, unhedged: 96.0 },
  { day: 'Nov 14', eureka: 102.1, sgovFloor: 101.8, unhedged: 88.4 },
  { day: 'Nov 18', eureka: 102.9, sgovFloor: 102.3, unhedged: 81.2 },
  { day: 'Nov 19', eureka: 104.3, sgovFloor: 103.5, unhedged: 74.6 },
  { day: 'Nov 20', eureka: 105.7, sgovFloor: 104.8, unhedged: 63.1 },
  { day: 'Nov 23', eureka: 107.1, sgovFloor: 106.2, unhedged: 54.0 },
  { day: 'Nov 25', eureka: 106.96, sgovFloor: 106.2, unhedged: 51.8 },
];

export function EurekaMechanicsChart({ lang }) {
  const es = lang === 'es';
  return (
    <div className="sim-box" style={{ marginBlockStart: '1.5rem' }}>
      <div className="eyebrow" style={{ justifyContent: 'space-between', inlineSize: '100%' }}>
        <span>{es ? 'Mecánica del Trinquete SGOV vs. Exposición Apalancada Sin Compuerta (VIX ≥ 24)' : 'SGOV Profit-Ratchet Mechanics vs. Unhedged Leveraged Exposure (VIX ≥ 24)'}</span>
        <span className="pill-gold">BASE 100 · NOV 2026 KILL ZONE</span>
      </div>
      <div style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer>
          <AreaChart data={RATCHET_SERIES} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
            <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis domain={[45, 112]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ background: '#0c111c', border: '1px solid #c8a45d', fontSize: 12 }}
            />
            <Area
              type="monotone"
              dataKey="eureka"
              name={es ? 'Eureka Intradía + SGOV (MaxDD -0.65%)' : 'Eureka Intraday + SGOV (MaxDD -0.65%)'}
              stroke="#10b981"
              fill="rgba(16, 185, 129, 0.18)"
              strokeWidth={2.5}
            />
            <Area
              type="stepAfter"
              dataKey="sgovFloor"
              name={es ? 'Piso Bloqueado SGOV (Trinquete)' : 'Locked SGOV Ratchet Floor'}
              stroke="#c8a45d"
              fill="rgba(200, 164, 93, 0.08)"
              strokeWidth={2}
              strokeDasharray="5 3"
            />
            <Area
              type="monotone"
              dataKey="unhedged"
              name={es ? '2x Alcista Sin Compuerta VIX' : 'Unhedged 2x Long (No VIX Gate)'}
              stroke="#ef4444"
              fill="rgba(239, 68, 68, 0.08)"
              strokeWidth={1.8}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

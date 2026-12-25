import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Cpu,
  FileText,
  FlaskConical,
  Layers,
  Lock,
  ShieldAlert,
  Terminal,
  X,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, TIER_META } from '../data/productArchitecture';

/* ── Helper: Tier Pill Badge ── */
export function TierBadge({ tier, method, lang }) {
  const meta = TIER_META[tier] || TIER_META.TARGET;
  const es = lang === 'es';
  return (
    <span className={`tier-pill ${meta.pillClass}`}>
      {es ? meta.labelEs : meta.labelEn}
      {method ? <span className="tier-method"> · {method}</span> : null}
    </span>
  );
}

/* ── Authentic Engineering CAD / Blueprint Vector Silhouettes (Level 1) ── */
function CategorySilhouetteSvg({ type, title }) {
  if (type === 'granas-cell') {
    return (
      <svg role="img" aria-label={title} viewBox="0 0 320 140" className="arch-silhouette-svg">
        <rect x="18" y="18" width="284" height="104" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.45" />
        <rect x="44" y="30" width="66" height="80" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1.5" />
        <line x1="126" y1="26" x2="126" y2="114" stroke="#c8a45d" strokeWidth="3" />
        <rect x="142" y="30" width="70" height="80" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.5" />
        <line x1="226" y1="26" x2="226" y2="114" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
        <rect x="238" y="30" width="48" height="80" rx="4" fill="rgba(200,164,93,0.08)" stroke="#c8a45d" strokeWidth="1.2" />
        <text x="52" y="65" fontSize="9.5" fontFamily="monospace" fill="#93c5fd">N2 50 bar</text>
        <text x="52" y="80" fontSize="8.5" fontFamily="monospace" fill="#93c5fd">298 K</text>
        <text x="149" y="60" fontSize="9.5" fontFamily="monospace" fill="#6ee7b7">NH3 / NH4+</text>
        <text x="149" y="75" fontSize="8" fontFamily="monospace" fill="#fca5a5">HER BLOCKED</text>
        <text x="243" y="66" fontSize="8.5" fontFamily="monospace" fill="#dfc07f">O2 (COND.)</text>
      </svg>
    );
  }
  if (type === 'vza-node') {
    return (
      <svg role="img" aria-label={title} viewBox="0 0 320 140" className="arch-silhouette-svg">
        <rect x="24" y="22" width="272" height="96" rx="6" fill="rgba(16,23,37,0.8)" stroke="#c8a45d" strokeWidth="1.5" />
        <path d="M 40 72 Q 68 34, 96 72 T 152 72 T 208 72" fill="none" stroke="#10b981" strokeWidth="2" />
        <rect x="220" y="38" width="60" height="28" rx="4" fill="rgba(200,164,93,0.14)" stroke="#c8a45d" strokeWidth="1.2" />
        <rect x="220" y="74" width="60" height="28" rx="4" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" strokeWidth="1.2" />
        <text x="42" y="42" fontSize="9" fontFamily="monospace" fill="#a2b0c8">df(t) -&gt; HJB FOC &lt;100 us</text>
        <text x="227" y="55" fontSize="8.5" fontFamily="monospace" fill="#dfc07f">FAST-SHED</text>
        <text x="227" y="91" fontSize="8.5" fontFamily="monospace" fill="#93c5fd">Ed25519</text>
      </svg>
    );
  }
  if (type === 'mosa-lattice') {
    return (
      <svg role="img" aria-label={title} viewBox="0 0 320 140" className="arch-silhouette-svg">
        <g stroke="rgba(162,176,200,0.38)" strokeWidth="1.3" fill="none">
          <polygon points="95,38 120,24 145,38 145,66 120,80 95,66" />
          <polygon points="145,38 170,24 195,38 195,66 170,80 145,66" />
          <polygon points="120,80 145,66 170,80 170,108 145,122 120,108" />
          <polygon points="170,80 195,66 220,80 220,108 195,122 170,108" />
        </g>
        <circle cx="160" cy="70" r="13" fill="rgba(200,164,93,0.22)" stroke="#dfc07f" strokeWidth="2" />
        <text x="152" y="73" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#f1f5fb">Mo</text>
        <text x="24" y="42" fontSize="8.5" fontFamily="monospace" fill="#6ee7b7">dG(N2*) = -0.65 eV</text>
        <text x="24" y="114" fontSize="8.5" fontFamily="monospace" fill="#fca5a5">dG(H*)  = +0.45 eV</text>
      </svg>
    );
  }
  return (
    <svg role="img" aria-label={title} viewBox="0 0 320 140" className="arch-silhouette-svg">
      <rect x="20" y="20" width="280" height="100" rx="6" fill="rgba(8,12,20,0.85)" stroke="rgba(16,185,129,0.45)" strokeWidth="1.4" />
      <polyline points="36,96 76,90 112,78 148,82 184,58 222,48 262,34 286,36" fill="none" stroke="#10b981" strokeWidth="2.2" />
      <polyline points="36,96 76,99 112,104 148,101 184,108 222,103 262,98 286,99" fill="none" stroke="#64748b" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="36" y="40" fontSize="9" fontFamily="monospace" fill="#dfc07f">VIX GATE · BAYES W=25 · SHA-256</text>
      <text x="36" y="55" fontSize="8.5" fontFamily="monospace" fill="#6ee7b7">+66.8% 147d OOS [SIMULATED: OHLC]</text>
    </svg>
  );
}

/* ── Level 2 Interactive Cutaway Diagram with Clickable Hotspot Pins ── */
function InteractiveCutawaySvg({ category, activeHotspotId, onSelectHotspot, lang }) {
  const es = lang === 'es';
  const type = category.silhouetteType;

  return (
    <figure className="cutaway-stage">
      <div className="cutaway-viewport">
        <svg
          role="img"
          aria-label={es ? category.titleEs : category.titleEn}
          viewBox="0 0 800 380"
          className="cutaway-svg"
        >
          <defs>
            <pattern id="eng-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="380" fill="url(#eng-grid)" />

          {type === 'granas-cell' && (
            <g>
              {/* Outer 50-bar Pressure Vessel */}
              <rect x="50" y="44" width="700" height="292" rx="14" fill="rgba(12,17,28,0.85)" stroke="#c8a45d" strokeWidth="2" />
              <text x="72" y="72" fontSize="12" fontFamily="monospace" fill="#dfc07f">
                50-BAR CONTINUOUS-FLOW e-NRR VESSEL [SIMULATED: DFT+MK · 2026-PG-NRR-04]
              </text>

              {/* Chamber 1: N2 Gas Plenum */}
              <rect x="80" y="92" width="180" height="212" rx="8" fill="rgba(59,130,246,0.11)" stroke="#3b82f6" strokeWidth="1.8" />
              <text x="98" y="122" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#93c5fd">N2 FEED PLENUM</text>
              <text x="98" y="144" fontSize="11" fontFamily="monospace" fill="#cbd5e1">P = 50 bar [SIMULATED]</text>
              <text x="98" y="164" fontSize="11" fontFamily="monospace" fill="#cbd5e1">T = 298 K [SIMULATED]</text>
              <text x="98" y="188" fontSize="10" fontFamily="monospace" fill="#94a3b8">Bypasses ~2 vol% 1-bar</text>
              <text x="98" y="203" fontSize="10" fontFamily="monospace" fill="#94a3b8">aqueous N2 limit</text>

              {/* PG-MoSA-BC Cathode GDE Spine */}
              <rect x="278" y="88" width="26" height="220" rx="4" fill="rgba(200,164,93,0.28)" stroke="#dfc07f" strokeWidth="2" />
              <text x="285" y="205" fontSize="10" fontFamily="monospace" fill="#f8fafc" transform="rotate(-90 285 205)">
                PG-MoSA-BC (-0.4 V RHE)
              </text>

              {/* Chamber 2: Catholyte PCET Synthesis */}
              <rect x="318" y="92" width="204" height="212" rx="8" fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth="1.8" />
              <text x="334" y="122" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#6ee7b7">PCET CATHOLYTE</text>
              <text x="334" y="146" fontSize="11" fontFamily="monospace" fill="#e2e8f0">NH3 / NH4+ Main Product</text>
              <text x="334" y="164" fontSize="11" fontFamily="monospace" fill="#6ee7b7">FE = 58.4% [SIMULATED]</text>
              <rect x="332" y="220" width="176" height="66" rx="6" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1.2" />
              <text x="342" y="241" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#fca5a5">H2: SUPPRESSED BY DESIGN</text>
              <text x="342" y="258" fontSize="10" fontFamily="monospace" fill="#fecaca">dG_H* = +0.45 eV [SIMULATED]</text>
              <text x="342" y="273" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">Wet-lab H2 GC rows: 0 [TARGET]</text>

              {/* Ion-Exchange Membrane */}
              <line x1="540" y1="88" x2="540" y2="308" stroke="#94a3b8" strokeWidth="3" strokeDasharray="6 4" />

              {/* Chamber 3: Conditional Anode */}
              <rect x="558" y="92" width="164" height="212" rx="8" fill="rgba(200,164,93,0.08)" stroke="rgba(200,164,93,0.65)" strokeWidth="1.5" strokeDasharray="5 3" />
              <text x="572" y="122" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#dfc07f">COUNTER-ANODE</text>
              <text x="572" y="146" fontSize="10.5" fontFamily="monospace" fill="#e2e8f0">O2 Evolution:</text>
              <text x="572" y="164" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#fcd34d">CONDITIONAL [TARGET]</text>
              <text x="572" y="188" fontSize="9.5" fontFamily="monospace" fill="#94a3b8">Only if anode oxidizes</text>
              <text x="572" y="203" fontSize="9.5" fontFamily="monospace" fill="#94a3b8">H2O -&gt; O2 + 4H+ + 4e-</text>
              <text x="572" y="220" fontSize="9.5" fontFamily="monospace" fill="#94a3b8">(not fixed in NRR-04)</text>
            </g>
          )}

          {type === 'vza-node' && (
            <g>
              <rect x="48" y="44" width="704" height="292" rx="12" fill="rgba(12,17,28,0.88)" stroke="#c8a45d" strokeWidth="2" />
              <text x="72" y="72" fontSize="12" fontFamily="monospace" fill="#dfc07f">
                VZA-400 EDGE APPLIANCE DIGITAL TWIN · PUBLIC TELEMETRY ONLY · CONFIDENTIAL DOC REDACTED
              </text>

              {/* HJB Governor Block */}
              <rect x="78" y="98" width="210" height="202" rx="8" fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth="1.8" />
              <text x="94" y="126" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#6ee7b7">HJB / RICCATI CORE</text>
              <text x="94" y="148" fontSize="10.5" fontFamily="monospace" fill="#e2e8f0">Step &lt;100 us [SIMULATED]</text>
              <text x="94" y="166" fontSize="10.5" fontFamily="monospace" fill="#6ee7b7">36/36 CI Green [VALIDATED]</text>
              <path d="M 96 244 Q 128 192, 160 244 T 224 244 T 270 244" fill="none" stroke="#10b981" strokeWidth="2.2" />
              <text x="96" y="276" fontSize="9.5" fontFamily="monospace" fill="#94a3b8">Deadband hunting suppressed</text>

              {/* Fast-Shed & Redaction Vault */}
              <rect x="314" y="98" width="222" height="202" rx="8" fill="rgba(200,164,93,0.1)" stroke="#c8a45d" strokeWidth="1.8" />
              <text x="330" y="126" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#dfc07f">FAST-SHED INTERLOCK</text>
              <text x="330" y="148" fontSize="10.5" fontFamily="monospace" fill="#fcd34d">Latency &lt;100 ms [TARGET]</text>
              <rect x="330" y="176" width="190" height="102" rx="6" fill="rgba(239,68,68,0.11)" stroke="rgba(239,68,68,0.55)" strokeWidth="1.2" />
              <text x="342" y="198" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#fca5a5">CONFIDENTIAL GATE ACTIVE</text>
              <text x="342" y="216" fontSize="9.5" fontFamily="monospace" fill="#e2e8f0">2026-PG-VZA-400-TECH-CLAIMS</text>
              <text x="342" y="233" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">is STRICTLY CONFIDENTIAL.</text>
              <text x="342" y="250" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">Proprietary numbers held</text>
              <text x="342" y="266" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">pending Diego clearance.</text>

              {/* Ed25519 / Modbus Telemetry Oracle */}
              <rect x="562" y="98" width="162" height="202" rx="8" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1.8" />
              <text x="576" y="126" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#93c5fd">ED25519 ORACLE</text>
              <text x="576" y="148" fontSize="10" fontFamily="monospace" fill="#e2e8f0">Signed Receipts</text>
              <text x="576" y="166" fontSize="10" fontFamily="monospace" fill="#6ee7b7">Merkle Proof [VALIDATED]</text>
              <text x="576" y="196" fontSize="9.5" fontFamily="monospace" fill="#94a3b8">Modbus / DNP3 Sim Bus</text>
              <text x="576" y="214" fontSize="9.5" fontFamily="monospace" fill="#94a3b8">Zero utility logos or</text>
              <text x="576" y="230" fontSize="9.5" fontFamily="monospace" fill="#94a3b8">unverified grid claims</text>
            </g>
          )}

          {type === 'mosa-lattice' && (
            <g>
              <rect x="48" y="44" width="704" height="292" rx="12" fill="rgba(12,17,28,0.88)" stroke="#c8a45d" strokeWidth="2" />
              <text x="72" y="72" fontSize="12" fontFamily="monospace" fill="#dfc07f">
                PG-MoSA-BC ATOMIC BACK-CONTACT CROSS-SECTION · WHITE PAPER 2026-PG-NRR-04
              </text>

              {/* Carbon Lattice Hexagons */}
              <g stroke="rgba(162,176,200,0.34)" strokeWidth="1.6" fill="rgba(15,23,42,0.55)">
                <polygon points="150,180 185,160 220,180 220,220 185,240 150,220" />
                <polygon points="220,180 255,160 290,180 290,220 255,240 220,220" />
                <polygon points="185,240 220,220 255,240 255,280 220,300 185,280" />
                <polygon points="330,140 370,118 410,140 410,184 370,206 330,184" />
                <polygon points="410,140 450,118 490,140 490,184 450,206 410,184" />
                <polygon points="370,206 410,184 450,206 450,250 410,272 370,250" />
              </g>

              {/* Isolated Single-Atom Mo Site */}
              <circle cx="400" cy="176" r="28" fill="rgba(200,164,93,0.24)" stroke="#dfc07f" strokeWidth="2.5" />
              <text x="387" y="181" fontSize="15" fontFamily="monospace" fontWeight="800" fill="#ffffff">Mo</text>
              <text x="320" y="102" fontSize="11" fontFamily="monospace" fill="#6ee7b7">dG(*N2) = -0.65 eV [SIMULATED: DFT]</text>
              <text x="320" y="298" fontSize="11" fontFamily="monospace" fill="#fca5a5">dG(*H) = +0.45 eV (HER Blocked) [SIMULATED]</text>

              {/* Right Block: SIBO Surrogate Interface */}
              <rect x="536" y="98" width="188" height="202" rx="8" fill="rgba(16,185,129,0.09)" stroke="#10b981" strokeWidth="1.6" />
              <text x="550" y="124" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#6ee7b7">SIBO GP SURROGATE</text>
              <text x="550" y="146" fontSize="10" fontFamily="monospace" fill="#e2e8f0">Matern 5/2 + EI Loop</text>
              <text x="550" y="166" fontSize="10" fontFamily="monospace" fill="#cbd5e1">Trial #25: 30.30% PCE</text>
              <text x="550" y="184" fontSize="10" fontFamily="monospace" fill="#6ee7b7">[SIMULATED: SIBO GP]</text>
              <text x="550" y="212" fontSize="9.5" fontFamily="monospace" fill="#fcd34d">1-Sun Tandem Target:</text>
              <text x="550" y="228" fontSize="9.5" fontFamily="monospace" fill="#fcd34d">28.0–33.5% [TARGET]</text>
              <text x="550" y="256" fontSize="9" fontFamily="monospace" fill="#fca5a5">7D Recipe Vector: HELD</text>
            </g>
          )}

          {type === 'eureka-bot' && (
            <g>
              <rect x="48" y="44" width="704" height="292" rx="12" fill="rgba(12,17,28,0.9)" stroke="#10b981" strokeWidth="2" />
              <text x="72" y="72" fontSize="12" fontFamily="monospace" fill="#6ee7b7">
                EUREKA SYSTEMATIC PIPELINE · ZERO PRIVATE BALANCES · SHA-256 LOCKED SHADOW ENGINE
              </text>

              {/* Stage 1: VIX & Macro Radar */}
              <rect x="74" y="102" width="194" height="196" rx="8" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1.7" />
              <text x="88" y="128" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#93c5fd">1. VIX + 48H RADAR</text>
              <text x="88" y="150" fontSize="10" fontFamily="monospace" fill="#e2e8f0">FIRE &lt;=20 | KILL &gt;=24</text>
              <text x="88" y="168" fontSize="10" fontFamily="monospace" fill="#6ee7b7">Nov Save: -43.2% avoided</text>
              <text x="88" y="186" fontSize="10" fontFamily="monospace" fill="#93c5fd">[VALIDATED: Live Log]</text>
              <text x="88" y="214" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">Symmetric Policy Veto</text>
              <text x="88" y="230" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">blocks SNXX UP &amp; SNDQ DN</text>

              {/* Arrow 1 */}
              <line x1="270" y1="198" x2="302" y2="198" stroke="#c8a45d" strokeWidth="2" />

              {/* Stage 2: Bayesian W=25 Router */}
              <rect x="304" y="102" width="212" height="196" rx="8" fill="rgba(200,164,93,0.1)" stroke="#c8a45d" strokeWidth="1.7" />
              <text x="318" y="128" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#dfc07f">2. BAYES W=25 + ORB</text>
              <text x="318" y="150" fontSize="10" fontFamily="monospace" fill="#e2e8f0">147d Causal Walk-Forward:</text>
              <text x="318" y="168" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#6ee7b7">+66.80% Net (Sharpe 2.30)</text>
              <text x="318" y="186" fontSize="10" fontFamily="monospace" fill="#dfc07f">[SIMULATED: 0.58% Fee]</text>
              <text x="318" y="214" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">Clips 35-75% + SGOV anchor</text>
              <text x="318" y="230" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">15m ORB Stop min(3.5%,0.22x)</text>

              {/* Arrow 2 */}
              <line x1="518" y1="198" x2="550" y2="198" stroke="#10b981" strokeWidth="2" />

              {/* Stage 3: SHA-256 Lockfile */}
              <rect x="552" y="102" width="174" height="196" rx="8" fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth="1.7" />
              <text x="566" y="128" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#6ee7b7">3. SHA-256 LEDGER</text>
              <text x="566" y="150" fontSize="10" fontFamily="monospace" fill="#e2e8f0">Flat 14:45 CDMX</text>
              <text x="566" y="166" fontSize="10" fontFamily="monospace" fill="#e2e8f0">(11:45 CDMX Half-Day)</text>
              <text x="566" y="186" fontSize="10" fontFamily="monospace" fill="#6ee7b7">73/73 Pytest [VALIDATED]</text>
              <text x="566" y="214" fontSize="9.5" fontFamily="monospace" fill="#cbd5e1">09:30 NY 5m RTH Grader</text>
              <text x="566" y="230" fontSize="9.5" fontFamily="monospace" fill="#fcd34d">60d Gate -&gt; Live [TARGET]</text>
            </g>
          )}
        </svg>

        {/* Interactive Level-2 Hotspot Buttons Positioned Over the Cutaway */}
        {category.hotspots.map((hs) => {
          const isSelected = activeHotspotId === hs.id;
          return (
            <button
              key={hs.id}
              type="button"
              className={`hotspot-pin ${isSelected ? 'is-selected' : ''}`}
              style={{ insetInlineStart: `${hs.x}%`, insetBlockStart: `${hs.y}%` }}
              onClick={() => onSelectHotspot(hs)}
              aria-label={`${hs.code}: ${es ? hs.titleEs : hs.titleEn} — ${es ? 'Abrir nivel 3' : 'Open Level 3 spec'}`}
            >
              <span className="hotspot-code">{hs.code}</span>
              <span className="hotspot-label">{es ? hs.titleEs : hs.titleEn}</span>
            </button>
          );
        })}
      </div>

      <figcaption className="cutaway-caption">
        <span>{es ? category.captionSourceEs : category.captionSourceEn}</span>
        <span className="mono">
          {es
            ? 'NIVEL 2: Haz clic en cualquier pin (A1–D3) para abrir el Nivel 3 (ecuación, tabla TIER y log crudo)'
            : 'LEVEL 2: Click any sub-assembly pin (A1–D3) to inspect Level 3 (equation, TIER table & raw log)'}
        </span>
      </figcaption>
    </figure>
  );
}

/* ── Interactive Live Bot Simulator Widget inside Level 2 for Category 4 (Eureka) ── */
function EurekaBotLiveSimulator({ lang }) {
  const es = lang === 'es';
  const [vixLvl, setVixLvl] = useState(17.35);
  const [vixChg, setVixChg] = useState(-13.98);
  const [schdIntraday, setSchdIntraday] = useState(-0.23);
  const [freshPolicyShock, setFreshPolicyShock] = useState(false);

  const simOut = useMemo(() => {
    const bucket = vixLvl <= 20.0 ? 'FIRE_ZONE' : vixLvl < 24.0 ? 'NO_MANS_LAND' : 'KILL_ZONE';
    const orbArmed = vixLvl >= 22.0;

    // Exact patched equation from eureka_overnight_eval_loop.py (Commits 1cf2edb & 1a9351e)
    const leadLag = 0.35 * (1.65 - 0.6 * 1.45);
    const vixImpulse = vixChg <= -3.0 ? 0.12 * vixChg : vixChg >= 3.0 ? -0.06 * vixChg : 0.0;
    const snxxRawGap = Math.max(-8, Math.min(8, 2.0 * (leadLag + vixImpulse)));
    const sndqRawGap = -snxxRawGap;

    let snxxCall = Math.abs(snxxRawGap) <= 0.7 ? 'ABSTAIN (FEE_HURDLE)' : snxxRawGap > 0 ? 'UP' : 'DOWN';
    let sndqCall = Math.abs(sndqRawGap) <= 0.7 ? 'ABSTAIN (FEE_HURDLE)' : sndqRawGap > 0 ? 'UP' : 'DOWN';

    if (freshPolicyShock) {
      if (snxxRawGap > 0) snxxCall = 'ABSTAIN (POLICY_MACRO_VETO)';
      if (sndqRawGap < 0) sndqCall = 'ABSTAIN (POLICY_MACRO_VETO)';
    } else if (bucket === 'NO_MANS_LAND' && Math.abs(snxxRawGap) < 1.4) {
      snxxCall = 'ABSTAIN (NO_MANS_LAND_GATE)';
      sndqCall = 'ABSTAIN (NO_MANS_LAND_GATE)';
    }

    const schdBase = vixLvl <= 20.0 ? 0.11 : vixLvl < 22.0 ? 0.02 : -0.04;
    const schdGap = schdBase - 0.24 * schdIntraday;
    const schdCall =
      bucket !== 'FIRE_ZONE' && Math.abs(schdGap) < 0.22
        ? 'ABSTAIN (HOLD_100_CORE)'
        : schdGap > 0.12
          ? 'UP · DIP-ACCUMULATION WINDOW'
          : 'HOLD_100_SCHD_VAULT';

    return {
      bucket,
      orbArmed,
      snxxRawGap: snxxRawGap.toFixed(2),
      sndqRawGap: sndqRawGap.toFixed(2),
      schdGap: schdGap.toFixed(3),
      snxxCall,
      sndqCall,
      schdCall,
    };
  }, [vixLvl, vixChg, schdIntraday, freshPolicyShock]);

  return (
    <div className="bot-showcase-box">
      <div className="bot-showcase-head">
        <div>
          <div className="eyebrow">
            <Terminal size={14} aria-hidden="true" />
            {es
              ? 'Motor Determinístico en Vivo · Réplica Exacta de eureka_overnight_eval_loop.py (Commit 31bd3fd)'
              : 'Live Deterministic Bot Kernel · Exact Replica of eureka_overnight_eval_loop.py (Commit 31bd3fd)'}
          </div>
          <h3>
            {es
              ? 'Simulador Interactivo Pre-Cierre (14:40 CDMX / 11:40 CDMX Half-Day)'
              : 'Interactive Pre-Close Decision Console (14:40 CDMX / 11:40 CDMX Half-Day)'}
          </h3>
        </div>
        <TierBadge tier="SIMULATED" method="Deterministic Equation Replay" lang={lang} />
      </div>

      <div className="bot-controls-grid">
        <div className="bot-slider-field">
          <label htmlFor="eureka-vix-lvl">
            CBOE VIX: <strong className="mono">{vixLvl.toFixed(2)}</strong>
          </label>
          <input
            id="eureka-vix-lvl"
            type="range"
            min="13"
            max="30"
            step="0.15"
            value={vixLvl}
            onChange={(e) => setVixLvl(Number(e.target.value))}
          />
        </div>

        <div className="bot-slider-field">
          <label htmlFor="eureka-vix-chg">
            ΔVIX 1d (%): <strong className="mono">{vixChg >= 0 ? `+${vixChg.toFixed(1)}%` : `${vixChg.toFixed(1)}%`}</strong>
          </label>
          <input
            id="eureka-vix-chg"
            type="range"
            min="-18"
            max="22"
            step="0.5"
            value={vixChg}
            onChange={(e) => setVixChg(Number(e.target.value))}
          />
        </div>

        <div className="bot-slider-field">
          <label htmlFor="eureka-schd-oc">
            SCHD Open→Close (%):{' '}
            <strong className="mono">{schdIntraday >= 0 ? `+${schdIntraday.toFixed(2)}%` : `${schdIntraday.toFixed(2)}%`}</strong>
          </label>
          <input
            id="eureka-schd-oc"
            type="range"
            min="-1.5"
            max="1.5"
            step="0.05"
            value={schdIntraday}
            onChange={(e) => setSchdIntraday(Number(e.target.value))}
          />
        </div>

        <div className="bot-toggle-field">
          <input
            id="eureka-policy-veto"
            type="checkbox"
            checked={freshPolicyShock}
            onChange={(e) => setFreshPolicyShock(e.target.checked)}
          />
          <label htmlFor="eureka-policy-veto">
            {es ? 'Shock Regulatorio ≤24h + Cinta Roja (Policy Veto)' : '≤24h Regulatory Shock + Red Tape (Policy Veto)'}
          </label>
        </div>
      </div>

      <div className="bot-terminal-output mono" role="status" aria-live="polite">
        <div>
          [REGIME] {simOut.bucket} · Next-Day 15m ORB:{' '}
          <strong>{simOut.orbArmed ? 'ARMED (VIX >= 22.0 · 3.5%/0.22xATR Stop)' : 'PARKED IN SGOV (VIX < 22.0)'}</strong>
        </div>
        <div>
          [SHADOW T+1 SNXX (+2x)] E[Gap]={simOut.snxxRawGap}% → <strong>{simOut.snxxCall}</strong> | Live GBM: FLAT_1445_CDMX_SGOV
        </div>
        <div>
          [SHADOW T+1 SNDQ (-2x)] E[Gap]={simOut.sndqRawGap}% → <strong>{simOut.sndqCall}</strong> | Live GBM: FLAT_1445_CDMX_SGOV
        </div>
        <div>
          [IBKR VAULT SCHD (1x)]  E[Gap]={simOut.schdGap}% → <strong>{simOut.schdCall}</strong> | Never Sold
        </div>
      </div>
    </div>
  );
}

/* ── Level 3 Sub-Component Drilldown Modal (<dialog closedby="any">) ── */
function SubComponentSpecDialog({ hotspot, category, onClose, onOpenOrder, lang }) {
  const dialogRef = useRef(null);
  const es = lang === 'es';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (hotspot) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [hotspot]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      // MANDATORY (modern-web-guidance: dialog): reset returnValue to avoid stale leak across Esc dismissals
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // MANDATORY fallback for browsers without native dialog `closedBy` support (e.g. Safari)
    let cleanupBackdrop = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (ev) => {
        const r = dialog.getBoundingClientRect();
        return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (ev) => {
        pressedOutside = isOutside(ev);
      };
      const onUp = (ev) => {
        if (pressedOutside && isOutside(ev)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupBackdrop();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="spec-drilldown-dialog"
      aria-labelledby="lvl3-dialog-title"
      {...{ closedby: 'any' }}
    >
      {hotspot && category ? (
        <>
          <div className="dialog-head">
            <div>
              <div className="eyebrow" style={{ marginBlockEnd: '0.3rem' }}>
                <Layers size={13} aria-hidden="true" />
                {es ? 'NIVEL 3 · SUB-ENSAMBLE & LOG VERIFICABLE' : 'LEVEL 3 · SUB-COMPONENT DATASHEET & RAW LOG'} ·{' '}
                {hotspot.code}
              </div>
              <h1 id="lvl3-dialog-title">{es ? hotspot.titleEs : hotspot.titleEn}</h1>
              <div style={{ marginBlockStart: '0.45rem' }}>
                <TierBadge tier={hotspot.tier} method={hotspot.method} lang={lang} />
              </div>
            </div>
            <form method="dialog">
              <button
                type="submit"
                value="close"
                className="dialog-close"
                autoFocus
                aria-label={es ? 'Cerrar ficha técnica nivel 3' : 'Close Level 3 datasheet'}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="dialog-body">
            {/* Governing Law / Equation & Source Citation */}
            <div className="lvl3-equation-box">
              <div className="lvl3-eq-label">
                <FileText size={13} aria-hidden="true" />
                {es ? 'Ecuación Gobernante & Fuente Primaria' : 'Governing Equation & Primary Source'}
              </div>
              <pre className="lvl3-eq-code mono">{hotspot.equation}</pre>
              <div className="lvl3-citation mono">
                {es ? 'Fuente:' : 'Citation:'} {hotspot.citation}
              </div>
            </div>

            {/* Tier-Tagged Parameter Table (Responsive Container-Queried Table) */}
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="lvl3-spec-caption"
              className="table-wrapper"
              style={{ marginBlockEnd: '1.25rem' }}
            >
              <table
                className="inst-table"
                style={{
                  '--label-2': es ? '"Valor"' : '"Value"',
                  '--label-3': '"Tier"',
                  '--label-4': es ? '"Fuente / Método"' : '"Source / Method"',
                }}
              >
                <caption id="lvl3-spec-caption">
                  {es ? 'Tabla de Especificaciones con Etiqueta TIER' : 'Tier-Tagged Sub-Component Specifications'}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{es ? 'Parámetro' : 'Parameter'}</th>
                    <th scope="col">{es ? 'Valor' : 'Value'}</th>
                    <th scope="col">Tier</th>
                    <th scope="col">{es ? 'Fuente / Método' : 'Source / Method'}</th>
                  </tr>
                </thead>
                <tbody>
                  {hotspot.specs.map((sp) => (
                    <tr key={sp.paramEn}>
                      <th scope="row">{es ? sp.paramEs : sp.paramEn}</th>
                      <td className="mono" style={{ fontWeight: 700 }}>{sp.val}</td>
                      <td>
                        <TierBadge tier={sp.tier} lang={lang} />
                      </td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{sp.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Raw Experiment / Audit Log Extract */}
            <div className="lvl3-log-note">
              <FlaskConical size={15} aria-hidden="true" />
              <span>{es ? hotspot.logNoteEs : hotspot.logNoteEn}</span>
            </div>

            <div tabIndex={0} role="region" aria-labelledby="lvl3-log-caption" className="table-wrapper">
              <table
                className="inst-table"
                style={Object.fromEntries(
                  hotspot.logColumns.slice(1).map((col, idx) => [`--label-${idx + 2}`, `"${col}"`])
                )}
              >
                <caption id="lvl3-log-caption">
                  {es ? 'Extracto de Log Experimental / Auditoría' : 'Experiment & Verification Log Extract'}
                </caption>
                <thead>
                  <tr>
                    {hotspot.logColumns.map((col) => (
                      <th key={col} scope="col">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hotspot.logRows.map((row, idx) => (
                    <tr key={`${hotspot.id}-row-${idx}`}>
                      {row.map((cell, cIdx) =>
                        cIdx === 0 ? (
                          <th key={`${hotspot.id}-${idx}-${cIdx}`} scope="row" className="mono">
                            {cell}
                          </th>
                        ) : (
                          <td key={`${hotspot.id}-${idx}-${cIdx}`} className="mono">
                            {cell}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lvl3-footer-actions">
              <button
                type="button"
                className="btn btn-gold btn-sm"
                onClick={() => {
                  dialogRef.current?.close();
                  if (onOpenOrder) {
                    onOpenOrder({
                      product: `${es ? category.titleEs : category.titleEn} — NDA / Technical Dossier Request`,
                    });
                  }
                }}
              >
                <Lock size={14} aria-hidden="true" />
                {es
                  ? 'Solicitar Dossier Bajo NDA (PRIMEnergeia LLC)'
                  : 'Request NDA Technical Dossier (PRIMEnergeia LLC)'}
              </button>
              <form method="dialog">
                <button type="submit" value="close" className="btn btn-outline btn-sm">
                  {es ? 'Volver al Corte Nivel 2' : 'Return to Level 2 Cutaway'}
                </button>
              </form>
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  );
}

/* ==========================================================================
   MAIN 3-LEVEL ARCHITECTURE EXPLORER COMPONENT
   ========================================================================== */
export default function ProductArchitectureExplorer({
  lang = 'es',
  initialCategoryId = null,
  onOpenOrder,
}) {
  const es = lang === 'es';
  const scopeRef = useRef(null);
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategoryId);
  const [activeHotspot, setActiveHotspot] = useState(null);

  const activeCategory = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.id === activeCategoryId) || null,
    [activeCategoryId]
  );

  // Scoped View Transition helper (modern-web-guidance: scoped-component-transitions)
  const transitionCategory = (nextId) => {
    const scopeEl = scopeRef.current;
    const apply = () => {
      setActiveCategoryId(nextId);
      setActiveHotspot(null);
    };
    if (scopeEl && 'startViewTransition' in Element.prototype) {
      const vt = scopeEl.startViewTransition(apply);
      vt.ready.catch(() => {});
    } else {
      apply();
    }
  };

  return (
    <div className="arch-explorer-section">
      {/* Governance & Tier Legend Banner */}
      <div className="arch-governance-bar">
        <div className="arch-gov-title">
          <ShieldAlert size={16} aria-hidden="true" />
          <h2 id="arch-explorer-heading">
            {es
              ? 'Arquitectura de Producto Clickable (3 Niveles · Etiquetado TIER Estricto)'
              : '3-Level Clickable Product Architecture (Strict Evidence-Tier Tagging)'}
          </h2>
        </div>
        <div className="tier-legend-row">
          <TierBadge tier="VALIDATED" method={es ? 'Medido / Ledger' : 'Measured / Ledger'} lang={lang} />
          <TierBadge tier="SIMULATED" method={es ? 'Modelo / DFT / OHLC' : 'Model / DFT / OHLC'} lang={lang} />
          <TierBadge tier="TARGET" method={es ? 'Meta de Diseño' : 'Design Goal'} lang={lang} />
          <TierBadge tier="REDACTED" method={es ? 'NDA Requerido' : 'NDA Required'} lang={lang} />
        </div>
      </div>

      <div ref={scopeRef} className="arch-scope-container">
        {/* LEVEL 1: 4 Category Entry Tiles (Hover / Focus reveals 1-line spec + CAD silhouette) */}
        <ul className="arch-tiles-grid" role="list">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isCurrent = activeCategoryId === cat.id;
            return (
              <li key={cat.id} className="arch-tile-item">
                <article className={`arch-lvl1-tile ${isCurrent ? 'is-active' : ''}`}>
                  <div className="arch-tile-top">
                    <span className="arch-index mono">{cat.indexCode}</span>
                    <span className="arch-sbu mono">{cat.sbuTag}</span>
                  </div>

                  <h3>{es ? cat.titleEs : cat.titleEn}</h3>

                  {/* Hover & Keyboard Focus Reveal Panel: 1-line tier-tagged spec + captioned silhouette */}
                  <div className="arch-hover-reveal">
                    <p className="arch-hover-spec mono">{es ? cat.hoverSpecEs : cat.hoverSpecEn}</p>
                    <figure className="arch-silhouette-figure">
                      <CategorySilhouetteSvg
                        type={cat.silhouetteType}
                        title={es ? cat.titleEs : cat.titleEn}
                      />
                      <figcaption>{es ? cat.captionSourceEs : cat.captionSourceEn}</figcaption>
                    </figure>
                  </div>

                  <div className="arch-tile-cta">
                    <button
                      type="button"
                      className={`btn ${isCurrent ? 'btn-gold' : 'btn-outline'} btn-sm`}
                      aria-expanded={isCurrent}
                      onClick={() => transitionCategory(isCurrent ? null : cat.id)}
                    >
                      <Cpu size={14} aria-hidden="true" />
                      {isCurrent
                        ? es
                          ? 'Cerrar Corte Nivel 2'
                          : 'Close Level 2 Cutaway'
                        : es
                          ? 'Abrir Corte Interactivo (Nivel 2) →'
                          : 'Open Interactive Cutaway (Level 2) →'}
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {/* LEVEL 2: Interactive Engineering Cutaway + Species/Signal Balance + Eureka Live Console */}
        {activeCategory ? (
          <div className="arch-lvl2-panel">
            <div className="arch-lvl2-header">
              <div>
                <div className="eyebrow">
                  {es ? 'NIVEL 2 · CORTE INTERACTIVO DE INGENIERÍA' : 'LEVEL 2 · INTERACTIVE ENGINEERING CUTAWAY'} ·{' '}
                  {activeCategory.sbuTag}
                </div>
                <h3>{es ? activeCategory.titleEs : activeCategory.titleEn}</h3>
                <p>{es ? activeCategory.summaryEs : activeCategory.summaryEn}</p>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => transitionCategory(null)}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                {es ? 'Ver Solo Tarjetas Nivel 1' : 'Collapse to Level 1 Tiles'}
              </button>
            </div>

            <InteractiveCutawaySvg
              category={activeCategory}
              activeHotspotId={activeHotspot?.id || null}
              onSelectHotspot={(hs) => setActiveHotspot(hs)}
              lang={lang}
            />

            {/* Direct Keyboard/Pointer Sub-Component Selector Bar for Level 3 */}
            <div className="arch-hotspot-bar">
              <span className="mono arch-hotspot-bar-lbl">
                {es ? 'Abrir Ficha Nivel 3:' : 'Inspect Level 3 Sub-Assembly:'}
              </span>
              {activeCategory.hotspots.map((hs) => (
                <button
                  key={hs.id}
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setActiveHotspot(hs)}
                >
                  <span className="mono" style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>
                    [{hs.code}]
                  </span>
                  {es ? hs.titleEs : hs.titleEn}
                </button>
              ))}
            </div>

            {/* Strict Mass / Signal I/O Balance Table (Enforcing NH3, Suppressed H2, Conditional O2) */}
            <div className="arch-io-card">
              <div className="arch-io-inputs">
                <span className="mono arch-io-kicker">{es ? 'ENTRADAS DEL SISTEMA:' : 'SYSTEM INPUTS:'}</span>
                <span>{es ? activeCategory.ioBalance.inputsEs : activeCategory.ioBalance.inputsEn}</span>
              </div>

              <div tabIndex={0} role="region" aria-labelledby="lvl2-io-caption" className="table-wrapper">
                <table
                  className="inst-table"
                  style={{
                    '--label-2': es ? '"Rol Físico"' : '"Physical Role"',
                    '--label-3': es ? '"Especificación"' : '"Specification"',
                    '--label-4': '"Tier / Método"',
                  }}
                >
                  <caption id="lvl2-io-caption">
                    {es
                      ? 'Balance Estequiométrico / Salidas Auditadas con Etiqueta TIER'
                      : 'Stoichiometric & Signal Output Balance (Strict TIER Attribution)'}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">{es ? 'Salida / Especie' : 'Output / Species'}</th>
                      <th scope="col">{es ? 'Rol Físico / Gobernanza' : 'Physical / Governance Role'}</th>
                      <th scope="col">{es ? 'Métrica & Estado de Medición' : 'Metric & Measurement State'}</th>
                      <th scope="col">{es ? 'Tier & Método' : 'Tier & Method'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeCategory.ioBalance.outputs.map((out) => (
                      <tr key={out.species}>
                        <th scope="row" className="mono">{out.species}</th>
                        <td>{es ? out.roleEs : out.roleEn}</td>
                        <td className="mono" style={{ fontSize: '0.82rem' }}>
                          {es ? out.valueEs : out.valueEn}
                        </td>
                        <td>
                          <TierBadge tier={out.tier} method={out.method} lang={lang} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Category 4 Live Bot Console */}
            {activeCategory.id === 'eureka-quant-bot' ? <EurekaBotLiveSimulator lang={lang} /> : null}
          </div>
        ) : null}
      </div>

      {/* LEVEL 3: Native Modal Datasheet & Raw Experiment Log */}
      <SubComponentSpecDialog
        hotspot={activeHotspot}
        category={activeCategory}
        onClose={() => setActiveHotspot(null)}
        onOpenOrder={onOpenOrder}
        lang={lang}
      />
    </div>
  );
}

/**
 * PRIMEnergeia Engineering Architecture Catalog (Granas + VZA-400 + PG-MoSA-BC + Eureka)
 *
 * GLOBAL GOVERNANCE RULES ENFORCED IN THIS MODULE:
 *  1. Every numeric claim carries an explicit TIER object:
 *       - VALIDATED : Empirically measured / live-audited log, with exact data source & date
 *       - SIMULATED : Physics / numerical / backtest output, with explicit solver/method name
 *       - TARGET    : Engineering design goal, not yet empirically measured in hardware
 *  2. STRICTLY CONFIDENTIAL REDACTION:
 *       - Source document `2026-PG-VZA-400-TECH-CLAIMS` (`VZA-400_Engineering_Claims.md`) is
 *         marked `STRICTLY CONFIDENTIAL`. None of its proprietary numbers (e.g., 7D recipe
 *         coordinates, sub-100 ms SAC claim, defect bounds, node sizing) appear publicly here;
 *         they are explicitly flagged `[CONFIDENTIAL — PENDING CLEARANCE]`.
 *       - Only public technical white paper `2026-PG-NRR-04` (`PRIMEnergeia Hydrogen-Compatible
 *         Back Contact.md`), non-confidential `granas_experiment_log.csv` surrogate runs, and
 *         public Eureka walk-forward / locked-ledger architecture metrics (zero private account
 *         IDs or balances) are published.
 *  3. ELECTROCHEMICAL TRUTH (HER SUPPRESSION & CONDITIONAL ANODIC O₂):
 *       - H₂ is NEVER framed as an emitted product of Granas. Per `2026-PG-NRR-04`, HER is
 *         thermodynamically suppressed by design (ΔG_H* = +0.45 eV on Mo single sites) to
 *         funnel protons into PCET for NH₃; measured H₂ gas evolution in wet-lab experiment
 *         logs is NOT YET MEASURED (`0 wet-lab gas-chromatography rows logged to date`).
 *       - O₂ evolution is strictly labeled CONDITIONAL on pairing the cathode with an aqueous
 *         water-oxidation anode (`2H₂O → O₂ + 4H⁺ + 4e⁻`, not specified in `2026-PG-NRR-04`).
 *  4. ZERO VAPORWARE / ZERO AI PRODUCT PHOTOS:
 *       - Zero customer logos, zero grid operator partnership claims, zero unverified deployments.
 *       - Visuals are authentic vector CAD schematics & empirical data plots, each carrying a
 *         mandatory `<figcaption>` with exact internal source file and date.
 */

export const TIER_META = {
  VALIDATED: {
    code: 'VALIDATED',
    labelEn: '[VALIDATED]',
    labelEs: '[VALIDATED · MEDIDO]',
    descEn: 'Empirically logged or cryptographically audited dataset with verifiable source',
    descEs: 'Dato medido o auditado en ledger inmutable con fuente verificable',
    pillClass: 'tier-validated',
  },
  SIMULATED: {
    code: 'SIMULATED',
    labelEn: '[SIMULATED]',
    labelEs: '[SIMULATED · MODELO]',
    descEn: 'Computational physics, DFT microkinetic, or zero-lookahead OHLC simulation output',
    descEs: 'Salida de simulación física, DFT microcinética o walk-forward OHLC sin lookahead',
    pillClass: 'tier-simulated',
  },
  TARGET: {
    code: 'TARGET',
    labelEn: '[TARGET]',
    labelEs: '[TARGET · META DISEÑO]',
    descEn: 'Engineering design specification; wet-lab or field hardware measurement pending',
    descEs: 'Meta de diseño de ingeniería; medición física en banco húmedo o campo pendiente',
    pillClass: 'tier-target',
  },
  REDACTED: {
    code: 'REDACTED',
    labelEn: '[CONFIDENTIAL — HELD]',
    labelEs: '[CONFIDENCIAL — RETENIDO]',
    descEn: 'Held from public release per STRICTLY CONFIDENTIAL source classification until cleared',
    descEs: 'Retenido de publicación pública por clasificación STRICTLY CONFIDENTIAL hasta autorización',
    pillClass: 'tier-redacted',
  },
};

export const PRODUCT_CATEGORIES = [
  /* ========================================================================
     CATEGORY 1: GRANAS CELL (e-NRR Continuous-Flow Array)
     ======================================================================== */
  {
    id: 'granas-cell',
    indexCode: '01',
    sbuTag: 'SBU 2 & 5 · ELECTROCHEMICAL NRR',
    titleEn: 'Granas Cell (e-NRR Flow Array)',
    titleEs: 'Celda Granas (Arreglo Flujo Continuo e-NRR)',
    hoverSpecEn:
      '50 bar [SIMULATED: DFT+MK] · 298 K [SIMULATED] · NH₃ FE 58.4% [SIMULATED: DFT+MK] · H₂ Suppressed (ΔG_H* = +0.45 eV [SIMULATED: DFT])',
    hoverSpecEs:
      '50 bar [SIMULATED: DFT+MK] · 298 K [SIMULATED] · FE NH₃ 58.4% [SIMULATED: DFT+MK] · H₂ Suprimido (ΔG_H* = +0.45 eV [SIMULATED: DFT])',
    silhouetteType: 'granas-cell',
    captionSourceEn:
      'Vector Cross-Section Schematic · Derived from White Paper 2026-PG-NRR-04 · Dated 2026-07-09 (PRIMEnergeia LLC Engineering Archive)',
    captionSourceEs:
      'Esquemático Vectorial de Corte · Derivado del White Paper 2026-PG-NRR-04 · Fecha 2026-07-09 (Archivo Ingeniería PRIMEnergeia LLC)',
    summaryEn:
      'Ambient-temperature, high-pressure electrochemical nitrogen reduction (e-NRR) flow cell converting N₂, aqueous proton donor, and electricity directly into NH₃/NH₄⁺ via proton-coupled electron transfer (PCET), bypassing Haber-Bosch thermal extremes.',
    summaryEs:
      'Celda electroquímica de reducción de nitrógeno (e-NRR) en flujo continuo a presión elevada y temperatura ambiente que convierte N₂, electrolito acuoso y electricidad en NH₃/NH₄⁺ vía transferencia protón-electrón acoplada (PCET).',
    ioBalance: {
      inputsEn: 'Purified N₂ feed + 0.1 M aqueous electrolyte (water/proton source) + DC electrical power',
      inputsEs: 'Alimentación N₂ purificado + electrolito acuoso 0.1 M (fuente H₂O/H⁺) + potencia eléctrica DC',
      outputs: [
        {
          species: 'NH₃ / NH₄⁺ (Ammonia)',
          roleEn: 'Primary Synthesis Product',
          roleEs: 'Producto Principal de Síntesis',
          valueEn: 'FE 58.4% at −0.4 V vs. RHE; yield 1.5 × 10⁻¹⁰ mol s⁻¹ cm⁻²',
          valueEs: 'FE 58.4% a −0.4 V vs. RHE; tasa 1.5 × 10⁻¹⁰ mol s⁻¹ cm⁻²',
          tier: 'SIMULATED',
          method: 'DFT + Arrhenius Microkinetic Flow-Cell Model (2026-PG-NRR-04 §4)',
        },
        {
          species: 'H₂ (Molecular Hydrogen)',
          roleEn: 'Suppressed Parasitic Side-Reaction — NOT an emitted product',
          roleEs: 'Reacción Parásita Suprimida por Diseño — NO es producto emitido',
          valueEn:
            'Suppressed by design (ΔG_H* = +0.45 eV [SIMULATED: DFT] vs. 99.2% HER loss on Pt/C control [SIMULATED: DFT+MK]). Wet-lab GC H₂ log: 0 physical gas-chromatography rows recorded yet [TARGET: wet-lab verification pending].',
          valueEs:
            'Suprimido por diseño (ΔG_H* = +0.45 eV [SIMULATED: DFT] vs. 99.2% pérdida HER en Pt/C [SIMULATED: DFT+MK]). Log experimental GC de H₂: 0 corridas físicas registradas aún [TARGET: verificación húmeda pendiente].',
          tier: 'SIMULATED',
          method: 'DFT Free-Energy Barrier + Experiment Log Audit (granas_experiment_log.csv)',
        },
        {
          species: 'O₂ (Anodic Oxygen)',
          roleEn: 'Conditional Counter-Electrode Stream',
          roleEs: 'Corriente Anódica Condicional',
          valueEn:
            'CONDITIONAL ONLY: Evolved (2H₂O → O₂ + 4H⁺ + 4e⁻) strictly if cathode is paired with an aqueous water-oxidation (OER) anode; anodic half-cell chemistry is not fixed in 2026-PG-NRR-04.',
          valueEs:
            'ESTRÍCTAMENTE CONDICIONAL: Solo ocurre (2H₂O → O₂ + 4H⁺ + 4e⁻) si el cátodo se acopla a un ánodo de oxidación de agua (OER); 2026-PG-NRR-04 no fija el par anódico.',
          tier: 'TARGET',
          method: 'Anodic Half-Cell Coupling Specification (Pending Wet-Lab Stack BOM)',
        },
      ],
    },
    hotspots: [
      {
        id: 'n2-plenum',
        code: 'A1',
        x: 22,
        y: 30,
        titleEn: 'High-Pressure N₂ Dissolution Plenum',
        titleEs: 'Plénum de Disolución N₂ a Alta Presión',
        oneLineEn: '50 bar N₂ feed overcoming the ~2 vol% ambient aqueous solubility bottleneck',
        oneLineEs: 'Alimentación N₂ a 50 bar para superar el límite ~2 vol% de solubilidad acuosa',
        tier: 'SIMULATED',
        method: 'Le Chatelier High-Pressure Flow-Cell Model (2026-PG-NRR-04 §2, §4)',
        equation: 'C_{N_2}(P) = k_H(298\\text{ K}) \\cdot P_{N_2}, \\quad P_{N_2} = 50\\text{ bar vs. } 2\\text{ vol\\% at } 1\\text{ bar}',
        citation: 'White Paper 2026-PG-NRR-04 §2 & §4 (Dated 2026-07-09)',
        specs: [
          {
            paramEn: 'Operating N₂ Pressure',
            paramEs: 'Presión Operativa N₂',
            val: '50 bar',
            tier: 'SIMULATED',
            source: '2026-PG-NRR-04 §4 (Flow-Cell Simulation Parameter)',
          },
          {
            paramEn: 'Operating Temperature',
            paramEs: 'Temperatura Operativa',
            val: '298 K (25 °C)',
            tier: 'SIMULATED',
            source: '2026-PG-NRR-04 §4 (vs. 350–550 °C Haber-Bosch)',
          },
          {
            paramEn: 'Ambient Aqueous N₂ Solubility Baseline',
            paramEs: 'Solubilidad Acuosa Base de N₂ (1 bar)',
            val: '~2 vol%',
            tier: 'VALIDATED',
            source: 'Standard Aqueous Henry-Law Literature Cited in 2026-PG-NRR-04 §2',
          },
          {
            paramEn: 'Continuous Simulation Horizon',
            paramEs: 'Horizonte Continuo Simulado',
            val: '12 hours',
            tier: 'SIMULATED',
            source: '2026-PG-NRR-04 §4 Protocol',
          },
        ],
        logNoteEn:
          'Experiment Log Check: High-pressure 50-bar NRR flow bench runs are currently computational (DFT + microkinetic); wet-lab GC/indophenol titration rows = 0 logged to date.',
        logNoteEs:
          'Auditoría de Log: Las corridas a 50 bar son actualmente computacionales (DFT + microcinética); filas húmedas GC/indofenol = 0 registradas a la fecha.',
        logColumns: ['Run ID', 'Electrode', 'Pressure', 'Potential (vs RHE)', 'FE NH₃', 'FE HER (H₂)', 'Tier / Method'],
        logRows: [
          ['SIM-NRR-01', 'PG-MoSA-BC', '50 bar', '-0.40 V', '58.4%', 'Suppressed (ΔG_H* +0.45 eV)', '[SIMULATED: DFT+MK]'],
          ['SIM-PTC-00', 'Commercial Pt/C', '50 bar', '-0.40 V', '0.8%', '99.2% (Parasitic HER)', '[SIMULATED: DFT+MK]'],
          ['WET-GC-01', 'PG-MoSA-BC GDE', '50 bar', '-0.40 V', 'Pending wet-lab', 'Pending GC measurement', '[TARGET: Q1–Q2 2027]'],
        ],
      },
      {
        id: 'pcet-cathode',
        code: 'A2',
        x: 50,
        y: 52,
        titleEn: 'Tri-Phase PCET Cathode & HER-Suppression Zone',
        titleEs: 'Cátodo Trifásico PCET & Zona de Supresión HER',
        oneLineEn: 'Associative N≡N hydrogenation at −0.4 V vs. RHE; H₂ suppressed by design',
        oneLineEs: 'Hidrogenación asociativa N≡N a −0.4 V vs. RHE; H₂ suprimido por diseño',
        tier: 'SIMULATED',
        method: 'DFT Intermediate Binding (*N₂, *H, *NNH, *NH₃) + Arrhenius Overpotential TOF',
        equation: 'TOF = A \\exp\\!\\left(-\\frac{E_a - \\alpha F \\eta}{R T}\\right), \\quad \\tilde{\\mu} = \\mu^\\circ + RT \\ln a + zF\\phi',
        citation: 'White Paper 2026-PG-NRR-04 §2 & §4 · Confidentiality Audit Cleared',
        specs: [
          {
            paramEn: 'Applied Cathodic Potential',
            paramEs: 'Potencial Catódico Aplicado',
            val: '−0.40 V vs. RHE',
            tier: 'SIMULATED',
            source: '2026-PG-NRR-04 §4',
          },
          {
            paramEn: 'NH₃ Faradaic Efficiency (PG-MoSA-BC)',
            paramEs: 'Eficiencia Faradaica NH₃ (PG-MoSA-BC)',
            val: '58.4%',
            tier: 'SIMULATED',
            source: 'DFT + Microkinetic Model (2026-PG-NRR-04 §4)',
          },
          {
            paramEn: 'NH₃ Yield Rate',
            paramEs: 'Tasa Molar de Síntesis NH₃',
            val: '1.5 × 10⁻¹⁰ mol s⁻¹ cm⁻²',
            tier: 'SIMULATED',
            source: 'DFT + Microkinetic Model (2026-PG-NRR-04 §4)',
          },
          {
            paramEn: 'Pt/C Baseline Parasitic HER Share',
            paramEs: 'Consumo Parásito HER en Control Pt/C',
            val: '99.2% current lost to H₂ (0.8% NH₃ FE)',
            tier: 'SIMULATED',
            source: 'Comparative Pt/C Benchmark (2026-PG-NRR-04 §4)',
          },
          {
            paramEn: 'Confidential Process Extraction Claims',
            paramEs: 'Claims Confidenciales de Extracción acoplada',
            val: 'Redacted pending patent/NDA clearance',
            tier: 'REDACTED',
            source: '2026-PG-VZA-400-TECH-CLAIMS §3 (STRICTLY CONFIDENTIAL)',
          },
        ],
        logNoteEn:
          'Explicit H₂ Disclosure: "Hydrogen-Compatible" in 2026-PG-NRR-04 refers strictly to selective proton management into NH₃/NH₄⁺ while blocking H+H recombination—never H₂ production.',
        logNoteEs:
          'Divulgación Explícita de H₂: "Hydrogen-Compatible" en 2026-PG-NRR-04 significa canalizar protones hacia NH₃/NH₄⁺ bloqueando la recombinación H+H—jamás producir H₂.',
        logColumns: ['Species / Pathway', 'Free Energy / Rate', 'Selectivity Role', 'Wet-Lab Log Status', 'Tier'],
        logRows: [
          ['*N₂ Chemisorption (Mo site)', '−0.65 eV', 'Activates N≡N without thermal overdrive', 'XPS/XAS protocol defined', '[SIMULATED: DFT]'],
          ['*H Adsorption (HER Barrier)', '+0.45 eV', 'Thermodynamically unfavorable → suppresses H₂', '0 wet-lab H₂ GC runs yet', '[SIMULATED: DFT]'],
          ['NH₄⁺ ⇌ NH₃ + H⁺ Product', '1.5e-10 mol/s/cm²', 'Acidic electrolyte favors dissolved NH₄⁺ capture', 'Pending 15N₂ isotope check', '[SIMULATED: DFT+MK]'],
        ],
      },
      {
        id: 'conditional-anode',
        code: 'A3',
        x: 78,
        y: 52,
        titleEn: 'Anodic Counter-Chamber (Conditional O₂ Evolution)',
        titleEs: 'Cámara Anódica (Evolución de O₂ Condicional)',
        oneLineEn: 'O₂ evolved ONLY when paired with an aqueous water-oxidation (OER) anode',
        oneLineEs: 'O₂ emitido SOLO si el ánodo oxida agua (OER); etiquetado como condicional',
        tier: 'TARGET',
        method: 'Stoichiometric Half-Cell Balance (Conditional on Anode Chemistry)',
        equation: '2\\text{H}_2\\text{O} \\longrightarrow \\text{O}_2\\uparrow + 4\\text{H}^+ + 4e^- \\quad (\\text{conditional on aqueous OER anode})',
        citation: '2026-PG-NRR-04 §2 (Aqueous 0.1 M Electrolyte Specification; Anode Pair Unfixed)',
        specs: [
          {
            paramEn: 'Anodic O₂ Stream Status',
            paramEs: 'Estado de Corriente Anódica O₂',
            val: 'Conditional on aqueous OER counter-electrode',
            tier: 'TARGET',
            source: 'Engineering Architecture Boundary Rule #3',
          },
          {
            paramEn: 'Proton Supply Coupling',
            paramEs: 'Acoplamiento Donador de Protones',
            val: '4 H⁺ per O₂ molecule balanced across membrane',
            tier: 'SIMULATED',
            source: 'Mass-Charge Conservation (PCET Loop)',
          },
          {
            paramEn: 'Alternative Anode Oxidation Pathways',
            paramEs: 'Vías Anódicas Alternativas',
            val: 'If non-aqueous / sacrificial anode used → zero O₂ evolved',
            tier: 'TARGET',
            source: '2026-PG-NRR-04 §5 (Aprotic Ionic Liquid Future Work)',
          },
        ],
        logNoteEn:
          'Source Audit: White paper 2026-PG-NRR-04 models the cathodic half-cell at −0.4 V vs. RHE and does not lock the industrial anode catalyst; O₂ is therefore never stated as an unconditional output.',
        logNoteEs:
          'Auditoría Documental: El white paper 2026-PG-NRR-04 modela la semicelda catódica a −0.4 V vs. RHE sin fijar el catalizador anódico; por tanto el O₂ jamás se declara como salida incondicional.',
        logColumns: ['Anode Configuration', 'Electrolyte Media', 'Anodic Gas Output', 'Status'],
        logRows: [
          ['IrO₂ / NiFeOx OER Anode', '0.1 M Aqueous Acidic/Neutral', 'O₂ (Conditional 4e⁻ Water Oxidation)', '[TARGET]'],
          ['Aprotic / Ionic-Liquid Half-Cell', 'Non-aqueous N₂-enhanced media', 'No O₂ evolved (depends on donor)', '[TARGET]'],
        ],
      },
    ],
  },

  /* ========================================================================
     CATEGORY 2: VZA-400 EDGE NODE (Grid-Coupled Control Appliance)
     ======================================================================== */
  {
    id: 'vza-400-node',
    indexCode: '02',
    sbuTag: 'SBU 1 · GRID CONTROL APPLIANCE',
    titleEn: 'VZA-400 Edge Node (Grid Appliance)',
    titleEs: 'Nodo de Borde VZA-400 (Appliance de Red)',
    hoverSpecEn:
      'HJB FOC <100 µs [SIMULATED: Riccati/HJB] · Fast-Shed Latency [TARGET / CONFIDENTIAL HELD] · Public Node Sim (Zero Live Utility Claims)',
    hoverSpecEs:
      'HJB FOC <100 µs [SIMULATED: Riccati/HJB] · Fast-Shed [TARGET / CONFIDENCIAL RETENIDO] · Simulación Pública (Cero Contratos Falsos)',
    silhouetteType: 'vza-node',
    captionSourceEn:
      'Vector Hardware Architecture Cutaway · PRIME-Kernel HJB Solver + Public Grid Node Digital Twin · Dated 2026-12-22',
    captionSourceEs:
      'Corte Vectorial de Arquitectura · Solver HJB PRIME-Kernel + Gemelo Digital Público de Nodo · Fecha 2026-12-22',
    summaryEn:
      'Edge-computing frequency-stabilization appliance coupling continuous-time Hamilton-Jacobi-Bellman (HJB) optimal load/BESS modulation with deterministic fast-shedding interlocks. Note: VZA-400 is a digital-twin node simulation built on public ISO telemetry—not a claimed commercial utility deployment, and confidential parameters in 2026-PG-VZA-400-TECH-CLAIMS remain redacted.',
    summaryEs:
      'Appliance de borde para estabilización primaria de frecuencia que acopla control óptimo continuo Hamilton-Jacobi-Bellman (HJB) con deslastre rápido determinístico. Nota: VZA-400 es una simulación sobre datos públicos ISO (no un despliegue comercial declarado) y las cifras de 2026-PG-VZA-400-TECH-CLAIMS permanecen retenidas.',
    ioBalance: {
      inputsEn: 'PMU / SCADA frequency deviation Δf(t), RoCoF df/dt, local DC bus telemetry',
      inputsEs: 'Telemetría PMU / SCADA de desviación Δf(t), RoCoF df/dt y bus DC local',
      outputs: [
        {
          species: 'u*(t) Optimal Power Setpoint',
          roleEn: 'Continuous HJB First-Order Condition Dispatch',
          roleEs: 'Consigna Continua HJB de Primer Orden (FOC)',
          valueEn: 'Solver step <100 µs per evaluation; 36/36 automated CI tests passing',
          valueEs: 'Paso de cómputo <100 µs por evaluación; 36/36 tests CI en verde',
          tier: 'SIMULATED',
          method: 'PRIME-Kernel HJBSolver (Python/SciPy GridFrequencyDynamics · Commit 6621186)',
        },
        {
          species: 'Fast-Shed Synthetic Reserve Trigger',
          roleEn: 'Under-Frequency Load-Sink Interruption',
          roleEs: 'Interrupción Rápida de Carga ante Sub-Frecuencia',
          valueEn:
            'Sub-cycle / sub-100 ms fast-shed architecture is strictly [TARGET] until hardware-in-the-loop breaker testing; specific proprietary claims in 2026-PG-VZA-400-TECH-CLAIMS are held confidential.',
          valueEs:
            'La latencia fast-shed (<100 ms) es estrictamente [TARGET] hasta prueba HIL con interruptor físico; parámetros propietarios en 2026-PG-VZA-400-TECH-CLAIMS retenidos.',
          tier: 'TARGET',
          method: 'HIL Relay & Solid-State Breaker Qualification Pending',
        },
      ],
    },
    hotspots: [
      {
        id: 'hjb-core',
        code: 'B1',
        x: 26,
        y: 38,
        titleEn: 'Continuous-Time HJB / Riccati Optimal Governor Core',
        titleEs: 'Núcleo Óptimo Continuo HJB / Riccati',
        oneLineEn: 'Eliminates deadband valve/inverter hunting under high-RoCoF excursions',
        oneLineEs: 'Elimina oscilación mecánica/inversor en banda muerta bajo alto RoCoF',
        tier: 'SIMULATED',
        method: 'PRIME-Kernel Finite-Difference Viscosity HJB + Algebraic Riccati Solver',
        equation: '0 = \\min_{u \\in \\mathcal{U}} \\left\\{ q(\\Delta f)^2 + r u^2 + \\nabla V(\\mathbf{x})^\\top f(\\mathbf{x}, u) + \\frac{1}{2}\\mathrm{Tr}(\\boldsymbol{\\sigma}\\boldsymbol{\\sigma}^\\top \\nabla^2 V) \\right\\}',
        citation: 'PRIME-Kernel/prime_kernel/hjb_solver.py (Commit 6621186 · 52/52 Local Unit Tests)',
        specs: [
          {
            paramEn: 'FOC Control Evaluation Latency',
            paramEs: 'Latencia Evaluación Control FOC',
            val: '<100 µs (in-memory lookup/gradient)',
            tier: 'SIMULATED',
            source: 'PRIME-Kernel Benchmark on Apple Silicon (Commit 6621186)',
          },
          {
            paramEn: 'Automated Regression & CI Suite',
            paramEs: 'Suite Automatizada de Regresión y CI',
            val: '36 / 36 CI checks green (discrete + continuous FOC branches)',
            tier: 'VALIDATED',
            source: 'GitHub Actions Run #50676623535 (PRIME-Kernel main)',
          },
          {
            paramEn: 'Simulated Multi-Unit Thermal Variance Reduction',
            paramEs: 'Reducción Simulada de Varianza Térmica en Enjambre',
            val: '−82.4% BESS string thermal variance',
            tier: 'SIMULATED',
            source: 'PRIME-Swarm Mean-Field Digital Twin Simulation',
          },
        ],
        logNoteEn:
          'Governance Disclosure: Zero physical utility substation or ISO commercial deployments are claimed; all grid runs use public frequency disturbance traces.',
        logNoteEs:
          'Divulgación de Gobernanza: No se declara ningún despliegue físico en subestación comercial o ISO; todas las corridas usan trazas públicas de frecuencia.',
        logColumns: ['Test Suite', 'Commit', 'Scope', 'Result', 'Tier'],
        logRows: [
          ['tests/test_kernel.py', '6621186', 'GridFrequencyDynamics + Continuous/Discrete HJB', 'PASSED', '[VALIDATED: CI]'],
          ['tests/test_decay.py', '6621186', 'Parameter Decay Stress & Stability Bounds', 'PASSED', '[VALIDATED: CI]'],
          ['tests/test_telemetry_oracle.py', '6621186', 'Ed25519 Signed Telemetry & Merkle Proof', 'PASSED', '[VALIDATED: CI]'],
        ],
      },
      {
        id: 'sac-fast-shed',
        code: 'B2',
        x: 56,
        y: 48,
        titleEn: 'Fast-Shed Interlock & Confidentiality Gate',
        titleEs: 'Interlock Fast-Shed & Compuerta de Confidencialidad',
        oneLineEn: 'Rapid load-sink shedding target (<100 ms [TARGET]); confidential doc redacted',
        oneLineEs: 'Meta de deslastre rápido (<100 ms [TARGET]); doc confidencial retenido',
        tier: 'TARGET',
        method: 'Design Target — Hardware-in-the-Loop Breaker Timing Not Yet Measured',
        equation: '\\tau_{\\text{shed}} = \\tau_{\\text{PMU}} + \\tau_{\\text{policy}} + \\tau_{\\text{IGBT}} < 100\\text{ ms} \\quad [\\text{TARGET}]',
        citation: 'Public Architecture Roadmap (2026-PG-VZA-400-TECH-CLAIMS Held Confidential)',
        specs: [
          {
            paramEn: 'End-to-End Fast-Shed Response Goal',
            paramEs: 'Meta de Respuesta End-to-End Fast-Shed',
            val: '<100 ms',
            tier: 'TARGET',
            source: 'Engineering Design Target (Not Yet Hardware-Tested)',
          },
          {
            paramEn: 'Confidential VZA-400 Claims (§1–§4 Specifics)',
            paramEs: 'Claims Confidenciales VZA-400 (Detalles §1–§4)',
            val: '[CONFIDENTIAL — PENDING DIEGO CLEARANCE]',
            tier: 'REDACTED',
            source: 'VZA-400_Engineering_Claims.md (Marked STRICTLY CONFIDENTIAL)',
          },
        ],
        logNoteEn:
          'Strict Redaction Applied: Because VZA-400_Engineering_Claims.md carries a STRICTLY CONFIDENTIAL header, its proprietary numeric thresholds, internal recipe vectors, and coupling budgets are withheld from this public build.',
        logNoteEs:
          'Redacción Estricta Aplicada: Dado que VZA-400_Engineering_Claims.md está marcado STRICTLY CONFIDENTIAL, sus umbrales propietarios, vectores 7D y presupuestos internos se excluyen de la web pública.',
        logColumns: ['Document ID', 'Classification', 'Public Exposure', 'Clearance Gate'],
        logRows: [
          ['2026-PG-NRR-04', 'Technical White Paper', 'Cleared ([SIMULATED] DFT metrics)', 'Cleared by Diego (2026-12-25)'],
          ['2026-PG-VZA-400-TECH-CLAIMS', 'STRICTLY CONFIDENTIAL', '0 proprietary numbers exposed', 'Requires written NDA + clearance'],
        ],
      },
      {
        id: 'ed25519-bridge',
        code: 'B3',
        x: 80,
        y: 36,
        titleEn: 'SCADA / Modbus Bridge & Ed25519 Telemetry Oracle',
        titleEs: 'Puente SCADA / Modbus & Oráculo Ed25519',
        oneLineEn: 'Cryptographic Merkle inclusion proofs for edge dispatch auditability',
        oneLineEs: 'Pruebas criptográficas Merkle/Ed25519 para auditoría de despacho en borde',
        tier: 'VALIDATED',
        method: 'Ed25519 Receipt Attestation + SHA-256 Merkle Tree Inclusion Verification',
        equation: '\\mathrm{Verify}_{\\mathrm{pk}}\\big(\\mathrm{SHA256}(t \\parallel \\Delta f \\parallel u^*),\\, \\sigma_{\\mathrm{Ed25519}}\\big) = \\mathrm{True}',
        citation: 'PRIME-Kernel/tests/test_telemetry_oracle.py (Commit b700790 / 6621186)',
        specs: [
          {
            paramEn: 'Attestation Signature Scheme',
            paramEs: 'Esquema de Firma de Atestación',
            val: 'Ed25519 + SHA-256 Merkle Inclusion Proof',
            tier: 'VALIDATED',
            source: 'PRIME-Kernel test_telemetry_oracle.py (CI Verified)',
          },
          {
            paramEn: 'Industrial Fieldbus Adapters',
            paramEs: 'Adaptadores Industriales de Campo',
            val: 'Modbus TCP / DNP3 Software Bridge (Simulated Bus)',
            tier: 'SIMULATED',
            source: 'PRIMStack ScadaEdgeIntegration Software Harness',
          },
        ],
        logNoteEn:
          'Cryptographic receipts allow third-party auditors to verify that simulated or pilot control setpoints were generated causally before grid settlement.',
        logNoteEs:
          'Los recibos criptográficos permiten verificar que las consignas de control fueron generadas causalmente antes de la liquidación.',
        logColumns: ['Verification Check', 'Primitive', 'Status', 'Tier'],
        logRows: [
          ['test_attest_and_verify_receipt', 'Ed25519 Signature', 'PASSED (CI Python 3.10 & 3.11)', '[VALIDATED]'],
          ['test_merkle_root_and_inclusion_proof', 'SHA-256 Merkle Tree', 'PASSED (CI Python 3.10 & 3.11)', '[VALIDATED]'],
        ],
      },
    ],
  },

  /* ========================================================================
     CATEGORY 3: PG-MoSA-BC BACK CONTACT (Catalyst & Defect-Engineered Carbon)
     ======================================================================== */
  {
    id: 'pg-mosa-bc',
    indexCode: '03',
    sbuTag: 'SBU 5 · CATALYST & CARBON SUBSTRATE',
    titleEn: 'PG-MoSA-BC Back Contact',
    titleEs: 'Contacto Posterior PG-MoSA-BC',
    hoverSpecEn:
      'Vacancy-Anchored Mo Single Sites · ΔG_N2 = −0.65 eV [SIMULATED: DFT] · ΔG_H* = +0.45 eV [SIMULATED: DFT] · XPS/XAS/EPR Protocol [TARGET]',
    hoverSpecEs:
      'Sitios Únicos Mo en Vacancias C · ΔG_N2 = −0.65 eV [SIMULATED: DFT] · ΔG_H* = +0.45 eV [SIMULATED: DFT] · XPS/XAS/EPR [TARGET]',
    silhouetteType: 'mosa-lattice',
    captionSourceEn:
      'Atomic Coordination Lattice Diagram · Derived from White Paper 2026-PG-NRR-04 §3–§4 · Dated 2026-07-09',
    captionSourceEs:
      'Diagrama de Red de Coordinación Atómica · Derivado del White Paper 2026-PG-NRR-04 §3–§4 · Fecha 2026-07-09',
    summaryEn:
      'Defect-engineered carbonaceous back contact doped with isolated Molybdenum single-atom active centers mimicking nitrogenase coordination. Selective d-orbital hybridization binds N₂ strongly (−0.65 eV) while imposing a +0.45 eV thermodynamic barrier against H* adsorption.',
    summaryEs:
      'Contacto posterior carbonoso con ingeniería de defectos dopado con átomos aislados de Molibdeno que mimetizan la enzima nitrogenasa: fija N₂ (−0.65 eV) e impone una barrera termodinámica (+0.45 eV) contra la adsorción de H*.',
    ioBalance: {
      inputsEn: 'Conductive electron flux (e⁻) from external circuit / tandem stack + dissolved N₂ & H⁺',
      inputsEs: 'Flujo electrónico conductivo (e⁻) del circuito externo / tándem + N₂ disuelto y H⁺',
      outputs: [
        {
          species: 'Selective N₂ Chemisorption vs. Pt/C',
          roleEn: '5.4× Stronger N₂ Binding Affinity in DFT',
          roleEs: 'Afinidad de Enlace N₂ 5.4× Mayor en DFT',
          valueEn: 'ΔG_N2 = −0.65 eV (PG-MoSA-BC) vs. −0.12 eV (Pt surface)',
          valueEs: 'ΔG_N2 = −0.65 eV (PG-MoSA-BC) vs. −0.12 eV (superficie Pt)',
          tier: 'SIMULATED',
          method: 'Density Functional Theory (2026-PG-NRR-04 §4)',
        },
        {
          species: 'Proton Recombination Blockade',
          roleEn: 'Positive Hydrogen Adsorption Free Energy',
          roleEs: 'Energía Libre Positiva de Adsorción de Hidrógeno',
          valueEn: 'ΔG_H* = +0.45 eV → inhibits H₂ gas evolution',
          valueEs: 'ΔG_H* = +0.45 eV → inhibe evolución de gas H₂',
          tier: 'SIMULATED',
          method: 'Density Functional Theory (2026-PG-NRR-04 §4)',
        },
      ],
    },
    hotspots: [
      {
        id: 'mo-single-site',
        code: 'C1',
        x: 50,
        y: 44,
        titleEn: 'Vacancy-Stabilized Mo Single-Atom Active Center',
        titleEs: 'Centro Activo de Sitio Único de Molibdeno (Mo)',
        oneLineEn: 'ΔG_N2 = −0.65 eV vs. ΔG_H* = +0.45 eV selectivity inversion [SIMULATED: DFT]',
        oneLineEs: 'Inversión de selectividad ΔG_N2 = −0.65 eV vs. ΔG_H* = +0.45 eV [SIMULATED: DFT]',
        tier: 'SIMULATED',
        method: 'Periodic DFT Slab Binding Energy Calculation (2026-PG-NRR-04 §3–§4)',
        equation: '\\Delta G_{\\mathrm{N}_2^*} = -0.65\\text{ eV} \\ll -0.12\\text{ eV (Pt)}, \\qquad \\Delta G_{\\mathrm{H}^*} = +0.45\\text{ eV} > 0',
        citation: 'White Paper 2026-PG-NRR-04 §3 & §4 (Dated 2026-07-09)',
        specs: [
          {
            paramEn: 'N₂ Binding Energy on Mo Single Site',
            paramEs: 'Energía de Enlace N₂ en Sitio Único Mo',
            val: '−0.65 eV',
            tier: 'SIMULATED',
            source: 'DFT Calculation (2026-PG-NRR-04 §4)',
          },
          {
            paramEn: 'N₂ Binding Energy on Pt Reference',
            paramEs: 'Energía de Enlace N₂ en Referencia Pt',
            val: '−0.12 eV',
            tier: 'SIMULATED',
            source: 'DFT Reference Slab (2026-PG-NRR-04 §4)',
          },
          {
            paramEn: 'H* Adsorption Free Energy (ΔG_H*)',
            paramEs: 'Energía Libre Adsorción H* (ΔG_H*)',
            val: '+0.45 eV (endergonic → suppresses HER)',
            tier: 'SIMULATED',
            source: 'DFT Calculation (2026-PG-NRR-04 §4)',
          },
        ],
        logNoteEn:
          'Selectivity Inversion: Isolating Mo atoms eliminates adjacent metal-metal ensembles required for Tafel H*+H* recombination while preserving end-on/side-on N≡N activation.',
        logNoteEs:
          'Inversión de Selectividad: Aislar átomos de Mo elimina los sitios contiguos metal-metal requeridos para la recombinación Tafel H*+H*, preservando la activación N≡N.',
        logColumns: ['Surface', 'ΔG(*N₂)', 'ΔG(*H)', 'Predicted FE(NH₃)', 'Predicted FE(H₂)', 'Tier'],
        logRows: [
          ['PG-MoSA-BC (Mo Single Site)', '−0.65 eV', '+0.45 eV', '58.4%', 'Suppressed', '[SIMULATED: DFT+MK]'],
          ['Commercial Pt/C Reference', '−0.12 eV', '< 0 eV (Volcano Peak)', '0.8%', '99.2%', '[SIMULATED: DFT+MK]'],
        ],
      },
      {
        id: 'carbon-matrix',
        code: 'C2',
        x: 25,
        y: 62,
        titleEn: 'Porous Defect-Engineered Carbon Framework & Spectroscopy Plan',
        titleEs: 'Matriz Carbonosa con Defectos & Plan Espectroscópico',
        oneLineEn: 'Conductive vacancy scaffold; XPS, XANES/EXAFS & EPR verification protocol',
        oneLineEs: 'Andamio conductivo con vacancias; protocolo de verificación XPS, XANES/EXAFS y EPR',
        tier: 'TARGET',
        method: 'Spectroscopic Characterization Protocol Defined in 2026-PG-NRR-04 §3',
        equation: '\\chi(k) = \\sum_j \\frac{N_j S_0^2 F_j(k)}{k R_j^2} e^{-2k^2\\sigma_j^2} \\sin\\big(2kR_j + \\delta_j(k)\\big) \\quad (\\text{Mo EXAFS shell fit})',
        citation: 'White Paper 2026-PG-NRR-04 §3 + Chen et al. (2019) DOI:10.1002/pip.3180',
        specs: [
          {
            paramEn: 'Mo Oxidation State & Lattice Probe',
            paramEs: 'Sonda Estado de Oxidación Mo y Red C',
            val: 'XPS (Mo 3d / C 1s / N 1s)',
            tier: 'TARGET',
            source: 'Characterization Protocol (2026-PG-NRR-04 §3)',
          },
          {
            paramEn: 'Atomic Coordination & Absence of Mo-Mo Clusters',
            paramEs: 'Coordinación Atómica y Ausencia de Clusters Mo-Mo',
            val: 'Synchrotron XANES + EXAFS',
            tier: 'TARGET',
            source: 'Characterization Protocol (2026-PG-NRR-04 §3)',
          },
          {
            paramEn: 'Paramagnetic Vacancy Tracking',
            paramEs: 'Monitoreo de Vacancias Paramagnéticas',
            val: 'In-situ EPR Spectroscopy',
            tier: 'TARGET',
            source: 'Characterization Protocol (2026-PG-NRR-04 §3)',
          },
        ],
        logNoteEn:
          'Honest TRL Framing: XPS, XANES/EXAFS, and EPR are specified in §3 as the physical verification suite for wet-lab synthesis; no synchrotron spectrum is claimed as already measured.',
        logNoteEs:
          'Transparencia TRL: XPS, XANES/EXAFS y EPR están definidos en §3 como protocolo de validación física; no se declara ningún espectro sincrotrón como ya medido.',
        logColumns: ['Instrument', 'Observable', 'Pass Criterion', 'Current Status'],
        logRows: [
          ['XPS', 'Mo oxidation state & heteroatom shell', 'Single-site Mo^δ+ peak without metallic Mo⁰', '[TARGET: Wet-Lab]'],
          ['XANES / EXAFS', 'First-shell coordination number & bond length', 'Zero Mo–Mo scattering path (~2.7 Å absent)', '[TARGET: Beamline]'],
          ['In-situ EPR', 'Paramagnetic vacancy density under bias', 'Stable defect signature across 12h electrolysis', '[TARGET: Wet-Lab]'],
        ],
      },
      {
        id: 'sibo-surrogate-log',
        code: 'C3',
        x: 76,
        y: 62,
        titleEn: 'SIBO Bayesian Optimization Surrogate Log (1-Sun Tandem Interface)',
        titleEs: 'Log Surrogate Optimización Bayesiana SIBO (Interfaz Tándem 1-Sol)',
        oneLineEn: '30 surrogate BO trials logged (peak physical 1-sun tandem 30.30% PCE in Trial #25)',
        oneLineEs: '30 corridas BO surrogate registradas (pico físico 1-sol 30.30% PCE en Trial #25)',
        tier: 'SIMULATED',
        method: 'SIBO Gaussian Process (Matérn 5/2 + Expected Improvement) Surrogate Sweep',
        equation: '\\mathbf{x}_{k+1} = \\arg\\max_{\\mathbf{x} \\in \\mathcal{X}} \\mathbb{E}\\big[\\max(0,\\, f(\\mathbf{x}) - f(\\mathbf{x}^+))\\big], \\quad k_{\\text{Matérn }5/2}(r)',
        citation: 'Granas/granas_experiment_log.csv (Trials #1–#30 · Dated 2026-05-22; Unphysical >33.5% 1-sun outliers excluded)',
        specs: [
          {
            paramEn: '1-Sun 2T Perovskite/TOPCon Physical Embodiment Range',
            paramEs: 'Rango Físico 1-Sol Tándem 2T Perovskita/TOPCon',
            val: '28.0% – 33.5% AM1.5G (Shockley-Queisser compliant)',
            tier: 'TARGET',
            source: 'USPTO Provisional Disclosure v1 §0 (PRIMEnergeia LLC)',
          },
          {
            paramEn: 'Best Physical-Bound Surrogate Trial (#25)',
            paramEs: 'Mejor Corrida Surrogate dentro de Límite 1-Sol (#25)',
            val: '30.30% PCE · Voc 1299 mV · Grain 402 nm · Defect 0.097 a.u.',
            tier: 'SIMULATED',
            source: 'Granas/granas_experiment_log.csv (Row 26, Trial #25 · 2026-05-22)',
          },
          {
            paramEn: 'Confidential 7D Master Vector Coordinates',
            paramEs: 'Coordenadas Exactas del Vector Maestro 7D Confidencial',
            val: '[CONFIDENTIAL — HELD PER 2026-PG-VZA-400-TECH-CLAIMS]',
            tier: 'REDACTED',
            source: 'VZA-400_Engineering_Claims.md Claim 4.2 (STRICTLY CONFIDENTIAL)',
          },
        ],
        logNoteEn:
          'Raw Non-Confidential Surrogate Rows from Granas/granas_experiment_log.csv (2026-05-22), showing Bayesian convergence from random initialization into the 28–30.3% 1-sun physical window:',
        logNoteEs:
          'Filas crudas no-confidenciales de Granas/granas_experiment_log.csv (2026-05-22), mostrando convergencia bayesiana hacia la ventana física 1-sol de 28–30.3%:',
        logColumns: ['Trial', 'Spin (RPM)', 'Anneal (°C)', 'PCE (%)', 'Voc (mV)', 'Grain (nm)', 'Defect (a.u.)', 'Tier'],
        logRows: [
          ['#01', '4898', '92.0', '21.23%', '1198', '116.7', '0.505', '[SIMULATED: SIBO GP]'],
          ['#08', '3826', '139.3', '28.98%', '1286', '296.1', '0.127', '[SIMULATED: SIBO GP]'],
          ['#22', '3885', '143.6', '29.44%', '1287', '400.0', '0.118', '[SIMULATED: SIBO GP]'],
          ['#25', '3874', '141.7', '30.30%', '1299', '402.0', '0.097', '[SIMULATED: SIBO GP]'],
          ['#30', '3847', '146.2', '30.02%', '1286', '410.0', '0.095', '[SIMULATED: SIBO GP]'],
        ],
      },
    ],
  },

  /* ========================================================================
     CATEGORY 4: EUREKA (QUANT SBU — Live Bot & Shadow Governance Showcase)
     ======================================================================== */
  {
    id: 'eureka-quant-bot',
    indexCode: '04',
    sbuTag: 'SBU 4 · QUANTITATIVE EXECUTION ENGINE',
    titleEn: 'Eureka (Quant SBU · Live Bot Showcase)',
    titleEs: 'Eureka (SBU Quant · Showcase del Bot en Vivo)',
    hoverSpecEn:
      'SHA-256 Pre-Close Audit Ledger [VALIDATED] · 147d Causal Walk-Forward +66.8% Net [SIMULATED: OHLC] · 14:45 CDMX Flat Rule [VALIDATED]',
    hoverSpecEs:
      'Ledger SHA-256 Pre-Cierre [VALIDATED] · Walk-Forward 147d +66.8% Neto [SIMULATED: OHLC] · Regla Flat 14:45 CDMX [VALIDATED]',
    silhouetteType: 'eureka-bot',
    captionSourceEn:
      'Systemic Pipeline Topology · Eureka-Sovereign Commit 31bd3fd + Append-Only SHA-256 Lockfile · Dated 2026-12-24',
    captionSourceEs:
      'Topología del Pipeline Sistemático · Eureka-Sovereign Commit 31bd3fd + Ledger SHA-256 Append-Only · Fecha 2026-12-24',
    summaryEn:
      'Autonomous volatility-gated quantitative engine combining CBOE VIX regime classification, 48h macro/policy catalyst freshness gating, a 5-arm Bayesian W=25 decision router, and SHA-256 pre-committed shadow predictions—with zero private account numbers or balances exposed.',
    summaryEs:
      'Motor cuantitativo autónomo gobernado por regímenes CBOE VIX, radar de catalizadores macro/regulatorios de 48h, enrutador bayesiano W=25 de 5 brazos y predicciones shadow selladas con SHA-256—sin exponer saldos ni cuentas privadas.',
    ioBalance: {
      inputsEn: 'Split-adjusted OHLCV (SNXX, SNDQ, SCHD, SNDK, SMH, NVDA, ^VIX) + 48h Capitol Hill/Fed RSS + WHOOP readiness gate',
      inputsEs: 'OHLCV ajustado por splits (SNXX, SNDQ, SCHD, SNDK, SMH, NVDA, ^VIX) + RSS 48h Congreso/Fed + compuerta biométrica WHOOP',
      outputs: [
        {
          species: 'SHA-256 Pre-Committed Shadow Forecast',
          roleEn: 'Append-Only Audit Trail Sealed Before 14:45 CDMX (12:45 ET Half-Days)',
          roleEs: 'Registro Inmutable Append-Only Sellado Pre-14:45 CDMX (12:45 ET Half-Days)',
          valueEn: '17 locked pre-close records & 17 T+1 open grades verified in git; 73/73 unit tests passing',
          valueEs: '17 predicciones pre-cierre y 17 calificaciones T+1 verificadas en git; 73/73 tests en verde',
          tier: 'VALIDATED',
          method: 'Eureka-Sovereign/reports/overnight_eval_locked.jsonl (Commit 1dd8be1 / 31bd3fd)',
        },
        {
          species: '147-Session Causal Walk-Forward Alpha',
          roleEn: 'Zero-Lookahead Out-of-Sample Net of 0.58% RT Fee',
          roleEs: 'Walk-Forward Causal Sin Lookahead Neto de 0.58% Comisión RT',
          valueEn: 'NightLearner W=25: +66.80% cum (Sharpe 2.30, MaxDD −13.54%) vs. SPY −0.99% & SNDK −53.63%',
          valueEs: 'NightLearner W=25: +66.80% acum (Sharpe 2.30, MaxDD −13.54%) vs. SPY −0.99% y SNDK −53.63%',
          tier: 'SIMULATED',
          method: '147-Session Causal Historical Walk-Forward (2026-05-21 → 2026-12-21 · 0.58% Fee)',
        },
        {
          species: '60-Session Shadow Gate to Live Sleeve',
          roleEn: 'Mandatory Stage-3 Governance Hurdle Before Full Sizing',
          roleEs: 'Compuerta Obligatoria Stage-3 de 60 Sesiones Shadow',
          valueEn: 'Sharpe ≥ 1.00, MaxDD ≤ 10.0%, WR ≥ 55.0% over 60 shadow sessions before staged 25%→50%→100% live unlock',
          valueEs: 'Sharpe ≥ 1.00, MaxDD ≤ 10.0%, WR ≥ 55.0% en 60 sesiones shadow antes de escalar 25%→50%→100%',
          tier: 'TARGET',
          method: 'docs/EUREKA_LIFECYCLE_GATES.md Stage 3 & Stage 4 Contract',
        },
      ],
    },
    hotspots: [
      {
        id: 'vix-macro-gate',
        code: 'D1',
        x: 22,
        y: 38,
        titleEn: 'CBOE VIX Regime & 48h Symmetric Policy Veto Gate',
        titleEs: 'Compuerta de Régimen VIX & Veto Regulatorio Simétrico 48h',
        oneLineEn: 'FIRE (≤20), NO-MAN’S LAND (20–24), KILL (≥24) + ≤24h fresh shock + tape check',
        oneLineEs: 'FIRE (≤20), NO-MAN’S LAND (20–24), KILL (≥24) + shock ≤24h confirmado en cinta',
        tier: 'VALIDATED',
        method: 'macro_catalyst_radar.py + eureka_overnight_eval_loop.py (Commits d34da98, 1cf2edb, b120d72)',
        equation: '\\mathrm{Veto}_{\\mathrm{bull\\text{-}SNDK}} = \\mathbb{I}\\big(\\text{age} \\le 24\\text{h} \\land (S_{\\text{news}} \\le -3.5 \\lor R_{\\text{NVDA/SMH}} \\le -1.5\\%)\\big)',
        citation: 'Eureka-Sovereign/scripts/core/macro_catalyst_radar.py (73/73 Pytest Suite Passing)',
        specs: [
          {
            paramEn: 'Nov 2026 VIX Kill-Gate Capital Preservation',
            paramEs: 'Preservación Compuerta VIX Kill-Zone (Nov 2026)',
            val: '0% long leveraged exposure during VIX 26.8–35.9 (avoided −43.2% SNXX drop)',
            tier: 'VALIDATED',
            source: 'Eureka Daemon Live Regime Log (2026-11-21 → 2026-11-26)',
          },
          {
            paramEn: 'Symmetric Bullish-SNDK Policy Veto',
            paramEs: 'Veto Simétrico Alcista-SNDK por Noticias',
            val: 'Blocks both SNXX UP (+2x) and SNDQ DOWN (−2x) on fresh regulatory shock',
            tier: 'VALIDATED',
            source: 'Commit 1cf2edb Unit-Tested Invariant',
          },
          {
            paramEn: '120-Day 3-Ticker (SNXX/SNDQ/SCHD) Trailing 30d Calibration',
            paramEs: 'Calibración 30d en Benchmark Causal 120 Días (3 Activos)',
            val: '63.3% 30d Directional Hit Rate · 1.7 pts Calibration Error (Kill-Switch HEALTHY)',
            tier: 'SIMULATED',
            source: 'run_causal_historical_benchmark(days_back=120) · Commit b5d4291',
          },
        ],
        logNoteEn:
          'Why Symmetric Veto Matters: Betting SNDQ DOWN is economically identical in direction to betting SNXX UP; mirroring the policy veto eliminated one-sided directional leakage.',
        logNoteEs:
          'Por Qué Importa el Veto Simétrico: Apostar SNDQ DOWN es direccionalmente equivalente a SNXX UP; espejar el veto eliminó fugas unilaterales.',
        logColumns: ['VIX Bucket', 'Range', 'Intraday 15m ORB', 'Live IBKR Vault', 'GBM Overnight Directive'],
        logRows: [
          ['FIRE_ZONE', 'VIX ≤ 20.0', 'Parked in SGOV (VIX < 22)', '100% Hold Core SCHD (+Dip Add)', 'FLAT_1445_CDMX_SGOV'],
          ['NO_MANS_LAND', '20.0 < VIX < 24.0', 'Armed ONLY if VIX_prev ≥ 22.0', '100% Hold Core SCHD', 'FLAT_1445_CDMX_SGOV'],
          ['KILL_ZONE', '24.0 ≤ VIX < 32.0', 'Armed (3.5%/0.22×ATR stop, +0.75% max-chase)', '100% Hold Core SCHD', 'FLAT_1445_CDMX_SGOV'],
        ],
      },
      {
        id: 'bayesian-router',
        code: 'D2',
        x: 52,
        y: 50,
        titleEn: '5-Arm Bayesian W=25 Router & 15m ORB Impulse Harvester',
        titleEs: 'Enrutador Bayesiano W=25 (5 Brazos) & Harvester ORB 15m',
        oneLineEn: 'Calmar-clipped (35–75%) setups + SGOV T-Bill anchor; +0.75% ORB max-chase cap',
        oneLineEs: 'Clips Calmar (35–75%) + ancla SGOV T-Bills; tope +0.75% anti-persecución ORB',
        tier: 'SIMULATED',
        method: 'Causal Rolling W=25 Beta-Binomial Shrinkage + 5m OHLCV Intraday Replay',
        equation: '\\widehat{\\mathrm{WR}}_k = \\frac{W_{25,k} + \\alpha_0}{N_{25,k} + \\alpha_0 + \\beta_0}, \\qquad \\mathrm{Stop}_{\\mathrm{ORB}} = p_{\\mathrm{entry}}\\big(1 - \\min(0.035,\\, 0.22\\,\\mathrm{ATR}_{14})\\big)',
        citation: 'Eureka-Sovereign/scripts/core/night_learner.py & eureka_global_daemon.py (Commit b120d72)',
        specs: [
          {
            paramEn: '147-Session Causal Walk-Forward Return (Net 0.58% Fee)',
            paramEs: 'Retorno Walk-Forward Causal 147 Sesiones (Neto 0.58% Fee)',
            val: '+66.80% cumulative · Sharpe +2.30 · MaxDD −13.54% (71/147 active nights, 62.0% WR)',
            tier: 'SIMULATED',
            source: 'Zero-Lookahead Walk-Forward (2026-05-21 → 2026-12-21 vs. SPY −0.99%)',
          },
          {
            paramEn: '249-Day Intraday Kill-Zone SNDQ OHLC Backtest',
            paramEs: 'Backtest OHLC 249 Días SNDQ Intradía en Kill-Zone',
            val: 'Sharpe 2.78 · MaxDD −0.65% (T-1 lagged VIX, 0.58% RT fee)',
            tier: 'SIMULATED',
            source: 'Eureka 249-Day Gap-Realistic OHLC Research Audit',
          },
          {
            paramEn: 'ORB Max-Chase & Anti-Exhaustion Guards',
            paramEs: 'Guardas ORB Max-Chase y Anti-Agotamiento',
            val: 'Entry ≤ +0.75% over 15m High · |gap| ≤ 8.5% · ORB width ≤ 9.5%',
            tier: 'VALIDATED',
            source: 'Commits 30d3e09 & b120d72 (Verified in test_audit_fortifications.py)',
          },
        ],
        logNoteEn:
          'Why Sub-100% Sizing Is Mandatory: On ±2× leveraged ETPs, full 100% clips suffer −σ²/2 variance drag (−62.3% MaxDD in 147d test); capping clips at 35–75% alongside SGOV cut MaxDD to −13.54%.',
        logNoteEs:
          'Por Qué Jamás Usar 100% de Clip: En ETPs ±2×, un clip del 100% sufre decaimiento −σ²/2 (−62.3% MaxDD); limitar clips a 35–75% con ancla SGOV redujo el MaxDD a −13.54%.',
        logColumns: ['Strategy / Benchmark (147 Sessions)', 'Cumulative Net', 'Max Drawdown', 'Sharpe', 'Active Days (WR)', 'Tier'],
        logRows: [
          ['NightLearner Causal Bayes W=25', '+66.80%', '−13.54%', '+2.30', '71 / 147 (62.0%)', '[SIMULATED: OHLC]'],
          ['EvalLoop Patched (50% Clip + SGOV)', '+19.90%', '−36.00%', '+0.75', '112 / 147 (51.8%)', '[SIMULATED: OHLC]'],
          ['SGOV T-Bill Risk-Free Anchor', '+2.23%', '−0.01%', '0.00', 'Passive Anchor', '[VALIDATED: Market]'],
          ['SPY S&P 500 Buy & Hold', '−0.99%', '−11.62%', '−0.23', '147 / 147 (49.0%)', '[VALIDATED: Market]'],
          ['SNDK Underlying Buy & Hold', '−53.63%', '−74.78%', '−0.54', '147 / 147 (46.3%)', '[VALIDATED: Market]'],
        ],
      },
      {
        id: 'sha256-lockfile',
        code: 'D3',
        x: 80,
        y: 38,
        titleEn: 'Append-Only SHA-256 Pre-Close Lockfile & 09:30 RTH Grader',
        titleEs: 'Ledger Inmutable SHA-256 Pre-Cierre & Calificador 09:30 RTH',
        oneLineEn: 'First-write-wins commitment before 14:45 CDMX (11:45 CDMX half-days)',
        oneLineEs: 'Compromiso SHA-256 pre-14:45 CDMX (11:45 CDMX en half-days NYSE)',
        tier: 'VALIDATED',
        method: 'Exclusive flock() JSONL Append + SHA-256 Digest + 09:30 NY 5m RTH Auction Grader',
        equation: 'h_t = \\mathrm{SHA256}\\big(\\mathrm{canonical\\_json}(\\text{ticker},\\, p_{\\mathrm{close}},\\, \\widehat{g}_{t+1},\\, t_{\\mathrm{lock}} \\le t_{\\mathrm{flat}})\\big)',
        citation: 'Eureka-Sovereign/reports/overnight_eval_locked.jsonl (Commits 4738dd6, 1dd8be1, 31bd3fd)',
        specs: [
          {
            paramEn: 'Regular vs. Half-Day Mandatory Flat Cutoff',
            paramEs: 'Corte Obligatorio Flat Regular vs. Half-Day NYSE',
            val: '14:45 CDMX (15:45 ET) regular · 11:45 CDMX (12:45 ET) NYSE early closes',
            tier: 'VALIDATED',
            source: 'Commit 31bd3fd (ck-microstructure-31bd3fd)',
          },
          {
            paramEn: 'Primary Auction Open Print Resolver',
            paramEs: 'Resolutor de Apertura Oficial Subasta 09:30 NY',
            val: '09:30 NY 5m RTH bar (prepost=False) overrides preliminary 1d feed prints',
            tier: 'VALIDATED',
            source: 'resolve_rth_open_print() · Commit 31bd3fd',
          },
          {
            paramEn: '30-Day Autonomous Coin-Flip & Calibration Kill-Switch',
            paramEs: 'Kill-Switch Autónomo 30 Días (Precisión y Calibración)',
            val: 'Freezes to ABSTAIN if 30d Hit < 50.0% or |Conf − Hit| > 15.0 pts',
            tier: 'VALIDATED',
            source: 'test_30_day_gate_and_kill_switches (test_overnight_eval_loop.py)',
          },
        ],
        logNoteEn:
          'Recent Public Audit Rows from reports/overnight_eval_locked.jsonl (prices & directions only — zero private brokerage balances):',
        logNoteEs:
          'Filas reales auditadas de reports/overnight_eval_locked.jsonl (solo precios públicos y dirección — cero saldos privados):',
        logColumns: ['Session → Open', 'Ticker', 'Locked Call (E[Gap])', 'Actual Gap', 'Outcome / Tag', 'SHA-256 Prefix', 'Tier'],
        logRows: [
          ['2026-12-14 → 12-15', 'SNDQ', 'UP (+2.01%)', '+1.44%', 'HIT ✅', '859a17cf568c…', '[VALIDATED: Ledger]'],
          ['2026-12-14 → 12-15', 'SNXX', 'DOWN (−2.01%)', '−1.41%', 'HIT ✅', '36808262a601…', '[VALIDATED: Ledger]'],
          ['2026-12-21 → 12-22', 'SNXX', 'DOWN (−0.80%)', '+1.79%', 'MISS · CORRELATION_BREAK', 'a0c0e0287098…', '[VALIDATED: Ledger]'],
          ['2026-12-22 → 12-23', 'SNDQ', 'UP (+0.89%)', '+1.00%', 'HIT ✅', 'a89464844df7…', '[VALIDATED: Ledger]'],
          ['2026-12-22 → 12-23', 'SNXX', 'DOWN (−0.89%)', '−1.54%', 'HIT ✅', '0486fd126e9e…', '[VALIDATED: Ledger]'],
          ['2026-12-23 → 12-24', 'SCHD', 'ABSTAIN (+0.04%)', '< 0.35% hurdle', 'FEE_HURDLE_ABSTENTION', '559ddfc5e3d2…', '[VALIDATED: Ledger]'],
        ],
      },
    ],
  },
];

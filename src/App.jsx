import { useEffect, useState } from 'react';
import ShowroomHeader from './components/ShowroomHeader';
import OrderDialog from './components/OrderDialog';
import {
  HomeOverview,
  FiscalSatPage,
  EnergyGridPage,
  EurekaQuantPage,
  GranasMaterialsPage,
  SovereignStudioPage,
} from './components/ShowroomPages';

const VALID_ROUTES = new Set([
  'home',
  'fiscal-sat',
  'energy-grid',
  'eureka-quant',
  'granas-materials',
  'sovereign-studio',
]);

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  return VALID_ROUTES.has(raw) ? raw : 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState(parseHashRoute);
  const [lang, setLang] = useState('es');
  const [orderContext, setOrderContext] = useState(null);

  useEffect(() => {
    const onHash = () => {
      setActiveRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const titlesEs = {
      home: 'Arquitectura de Productos (Granas · VZA-400 · PG-MoSA-BC · Eureka) | PRIMEnergeia LLC',
      'fiscal-sat': 'PRIME-FiscalSAT™ Auditoría Determinística CFDI 4.0 | PRIMEnergeia LLC',
      'energy-grid': 'VZA-400 Edge Node & Control Óptimo HJB | PRIMEnergeia LLC',
      'eureka-quant': 'Eureka Sovereign™ Motor Cuantitativo & Consola en Vivo | PRIMEnergeia LLC',
      'granas-materials': 'Celda Granas (e-NRR 50-bar) & PG-MoSA-BC Back Contact | PRIMEnergeia LLC',
      'sovereign-studio': 'Escrutinio Institucional DDQ & Sovereign Studio | PRIMEnergeia LLC',
    };
    const titlesEn = {
      home: 'Product Architecture (Granas · VZA-400 · PG-MoSA-BC · Eureka) | PRIMEnergeia LLC',
      'fiscal-sat': 'PRIME-FiscalSAT™ Deterministic CFDI 4.0 Audit | PRIMEnergeia LLC',
      'energy-grid': 'VZA-400 Edge Node & Continuous HJB Control | PRIMEnergeia LLC',
      'eureka-quant': 'Eureka Sovereign™ Quant SBU & Live Bot Console | PRIMEnergeia LLC',
      'granas-materials': 'Granas Cell (50-bar e-NRR) & PG-MoSA-BC Back Contact | PRIMEnergeia LLC',
      'sovereign-studio': 'Institutional DDQ & Sovereign Studio | PRIMEnergeia LLC',
    };
    document.title = (lang === 'es' ? titlesEs : titlesEn)[activeRoute] || titlesEs.home;
  }, [lang, activeRoute]);

  const es = lang === 'es';

  return (
    <>
      <ShowroomHeader
        activeRoute={activeRoute}
        lang={lang}
        setLang={setLang}
        onOpenOrder={setOrderContext}
      />

      <main id="main-content">
        {activeRoute === 'home' && <HomeOverview lang={lang} onOpenOrder={setOrderContext} />}
        {activeRoute === 'fiscal-sat' && <FiscalSatPage lang={lang} onOpenOrder={setOrderContext} />}
        {activeRoute === 'energy-grid' && <EnergyGridPage lang={lang} onOpenOrder={setOrderContext} />}
        {activeRoute === 'eureka-quant' && <EurekaQuantPage lang={lang} onOpenOrder={setOrderContext} />}
        {activeRoute === 'granas-materials' && <GranasMaterialsPage lang={lang} onOpenOrder={setOrderContext} />}
        {activeRoute === 'sovereign-studio' && <SovereignStudioPage lang={lang} onOpenOrder={setOrderContext} />}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-col">
            <div style={{ fontWeight: 800, letterSpacing: '0.1em', color: 'var(--text-primary)', marginBlockEnd: '0.5rem' }}>
              PRIME<span style={{ color: 'var(--gold)' }}>nergeia</span> LLC
            </div>
            <p>
              {es
                ? 'Entidad legal incorporada en Wyoming, EE.UU. Tesorería corporativa vía Mercury Bank (ACH / Wire / SWIFT) y custodia cuantitativa en Interactive Brokers.'
                : 'Wyoming, USA limited liability company. Corporate treasury via Mercury Bank (ACH / Wire / SWIFT) and quantitative custody at Interactive Brokers.'}
            </p>
          </div>

          <div className="footer-col">
            <h4>{es ? 'Arquitectura & Showrooms' : 'Product Architecture'}</h4>
            <ul>
              <li><a href="#/granas-materials">Granas Cell (e-NRR) &amp; PG-MoSA-BC</a></li>
              <li><a href="#/energy-grid">VZA-400 Edge Node (HJB &lt;100 µs [SIMULATED])</a></li>
              <li><a href="#/eureka-quant">Eureka Sovereign™ (Quant SBU Showcase)</a></li>
              <li><a href="#/fiscal-sat">PRIME-FiscalSAT™ (CFDI 4.0 Engine)</a></li>
              <li><a href="#/sovereign-studio">Institutional DDQ &amp; Studio</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{es ? 'Documentación Verificable' : 'Verifiable Briefs'}</h4>
            <ul>
              <li><a href="/docs/PRIME_FiscalSAT_OnePager_Cierre2026.pdf" target="_blank" rel="noopener noreferrer">One-Pager FiscalSAT 2026 (PDF)</a></li>
              <li><a href="/docs/PRIME_FiscalSAT_Sample_Dictamen_2026.pdf" target="_blank" rel="noopener noreferrer">{es ? 'Dictamen Muestra CFDI 4.0 (PDF)' : 'Sample CFDI 4.0 Report (PDF)'}</a></li>
              <li><a href="/privacy.html">{es ? 'Aviso de Privacidad' : 'Privacy Policy'}</a></li>
              <li><a href="/terms.html">{es ? 'Términos Institucionales' : 'Terms of Service'}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{es ? 'Mesa Comercial Directa' : 'Direct Commercial Desk'}</h4>
            <ul>
              <li><a href="mailto:diego@primenergeia.com">diego@primenergeia.com</a></li>
              <li>Wyoming, USA · Mexico City Ops</li>
              <li>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  style={{ marginBlockStart: '0.5rem' }}
                  onClick={() =>
                    setOrderContext({ product: 'PRIME-FiscalSAT™ · Piloto de Validación 24h ($0 USD)' })
                  }
                >
                  {es ? 'Contratar / Piloto →' : 'Engage / Pilot →'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <span>© 2026 PRIMEnergeia LLC (Wyoming, United States). All commercial engagements settle via Mercury Bank.</span>
          <span className="mono">NO MEXICAN S.A.S. INCORPORATED · ZERO-CLOUD DETERMINISTIC STACK</span>
        </div>
      </footer>

      <OrderDialog orderContext={orderContext} onClose={() => setOrderContext(null)} lang={lang} />
    </>
  );
}

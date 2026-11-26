import React, { useEffect, useState } from 'react';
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
  }, [lang]);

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
              PRIME<span style={{ color: 'var(--gold)' }}>nergeia</span>
            </div>
            <p>
              {es
                ? 'Infraestructura determinística en Python para Auditoría Fiscal SAT, Control Óptimo de Redes Eléctricas y Gestión Cuantitativa.'
                : 'Deterministic Python infrastructure for Mexican SAT Auditing, Optimal Power Grid Control, and Systematic Quantitative Management.'}
            </p>
          </div>

          <div className="footer-col">
            <h4>{es ? 'Showrooms Comerciales' : 'Commercial Showrooms'}</h4>
            <ul>
              <li><a href="#/fiscal-sat">PRIME-FiscalSAT™ (SBU 5)</a></li>
              <li><a href="#/energy-grid">PRIME-Swarm™ &amp; CodigoRed™ (SBU 1)</a></li>
              <li><a href="#/eureka-quant">Eureka Sovereign™ (SBU 4 · LLC)</a></li>
              <li><a href="#/granas-materials">Granas &amp; PRIME Power (SBU 2/3)</a></li>
              <li><a href="#/sovereign-studio">PRIME Sovereign Studio (SBU 7/9)</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{es ? 'Documentación Descargable' : 'Downloadable Briefs'}</h4>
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
              <li>Ciudad de México · Wyoming, USA</li>
              <li>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  style={{ marginBlockStart: '0.5rem' }}
                  onClick={() =>
                    setOrderContext({ product: 'PRIME-FiscalSAT™ · Piloto de Validación 24h ($0 MXN)' })
                  }
                >
                  {es ? 'Iniciar Piloto 24h →' : 'Launch 24h Pilot →'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <span>© 2026 PRIMEnergeia S.A.S. (México) &amp; PRIMEnergeia LLC (Wyoming, USA).</span>
          <span className="mono">ZERO-CLOUD EXECUTION · DETERMINISTIC PYTHON STACK</span>
        </div>
      </footer>

      <OrderDialog orderContext={orderContext} onClose={() => setOrderContext(null)} lang={lang} />
    </>
  );
}

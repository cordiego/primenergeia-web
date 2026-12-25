import { useEffect, useRef } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import { ROUTES } from '../data/catalog';

export default function ShowroomHeader({ activeRoute, lang, setLang, onOpenOrder }) {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    // MANDATORY feature detection for popover polyfill (modern-web-guidance: navbar)
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
      document.head.appendChild(script);
    }

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastHeaderWidth = 0;

    const syncLayout = () => {
      const currentWidth = header.getBoundingClientRect().width;
      const wasWide = header.classList.contains('is-wide');
      if (!wasWide && currentWidth <= lastHeaderWidth && lastHeaderWidth > 0) {
        return;
      }
      lastHeaderWidth = currentWidth;

      const wasOpen = menu.matches(':popover-open') || menu.classList.contains(':popover-open');
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;
      if (fitsInline) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            /* ignore */
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    syncLayout();
    const ro = new ResizeObserver(syncLayout);
    ro.observe(header);
    ro.observe(menu);
    return () => ro.disconnect();
  }, [lang]);

  const handleNavClick = () => {
    const menu = menuRef.current;
    if (menu && menu.hasAttribute('popover') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        {lang === 'es' ? 'Saltar al contenido principal' : 'Skip to main content'}
      </a>

      <div className="inst-strip">
        <div className="inst-strip-inner">
          <div className="strip-metrics">
            <span>
              <span className="strip-dot" aria-hidden="true" />
              PRIMEnergeia LLC (Wyoming, USA) · Mercury Corporate Treasury
            </span>
            <span>IBKR Custody (1x Spot &amp; SGOV) [VALIDATED]</span>
            <span>HJB FOC &lt;100 µs [SIMULATED]</span>
            <span>CONFIDENTIAL GATE: ACTIVE</span>
          </div>
          <div>
            <a href="mailto:diego@primenergeia.com" style={{ color: 'var(--gold-bright)', textDecoration: 'none' }}>
              diego@primenergeia.com
            </a>
          </div>
        </div>
      </div>

      <header ref={headerRef} className="site-header">
        <div ref={innerRef} className="header-inner">
          <a className="site-logo" href="#/">
            <span className="logo-mark" aria-hidden="true">P</span>
            <span>
              PRIME<span className="gold">nergeia</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
            >
              <Menu size={16} aria-hidden="true" />
              <span>{lang === 'es' ? 'Menú' : 'Menu'}</span>
            </button>

            <ul id="site-menu" ref={menuRef} className="site-menu" popover="auto">
              {ROUTES.map((r) => (
                <li key={r.id}>
                  <a
                    href={r.path}
                    aria-current={activeRoute === r.id ? 'page' : undefined}
                    onClick={handleNavClick}
                  >
                    {lang === 'es' ? r.labelEs : r.labelEn}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-btn"
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              aria-label={lang === 'es' ? 'Switch language to English' : 'Cambiar idioma a Español'}
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button
              type="button"
              className="btn btn-gold btn-sm"
              onClick={() =>
                onOpenOrder({
                  product: 'PRIME-FiscalSAT™ · Piloto de Validación 24h ($0 USD)',
                })
              }
            >
              {lang === 'es' ? 'Contratar / Piloto' : 'Engage / Pilot'}
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

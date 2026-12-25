import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Copy, Landmark, Mail, ShieldCheck } from 'lucide-react';

const PRODUCT_OPTIONS = [
  'PRIME-FiscalSAT™ · Piloto de Validación 24h ($0 USD)',
  'PRIME-FiscalSAT™ · Sprint Cierre Fiscal 2026 ($650 USD / $12,000 MXN)',
  'PRIME-FiscalSAT™ · Despacho Pro 15 RFCs ($1,350 USD / $25,000 MXN)',
  'VZA-400 Edge Node / PRIME-Swarm™ · Control Óptimo HJB ($2,500 USD / Sprint)',
  'PRIME-CodigoRed™ · Diagnóstico CRE RES/550/2021 ($850 USD / $15k MXN)',
  'PRIME-PPAGuard™ / PRIME-CierreSolar™ · Licencia Comercial',
  'Eureka Sovereign™ (LLC) · Institutional DDQ & Shadow Ledger Audit',
  'Granas Cell (e-NRR) / PG-MoSA-BC Back Contact · NDA Technical Dossier',
];

export default function OrderDialog({ orderContext, onClose, lang }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const announcerRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(PRODUCT_OPTIONS[0]);
  const [settlement, setSettlement] = useState('Mercury US ACH / Domestic Wire (USD)');
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (orderContext) {
      const match =
        PRODUCT_OPTIONS.find((opt) =>
          opt.toLowerCase().includes((orderContext.product || '').slice(0, 14).toLowerCase())
        ) || orderContext.product || PRODUCT_OPTIONS[0];
      setSelectedProduct(match);
      setSubmittedOrder(null);
      setCopied(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [orderContext]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const form = formRef.current;
    if (!dialog || !form) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupBackdrop = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => { pressedOutside = outside(e); };
      const onUp = (e) => { if (pressedOutside && outside(e)) dialog.close(); };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    let announceTimer = null;

    const linkError = (el, shown) => {
      const errId = el.dataset.error;
      if (!errId) return;
      const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errId);
      if (shown) ids.push(errId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const syncField = (el, announce = false) => {
      if (!el?.matches?.('input, select, textarea')) return;
      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : !el.validity.valid && Boolean(dirtyState.get(el)?.hasBlurred);

      if (!supportsUserInvalid && dirtyState.get(el)?.hasBlurred) {
        el.classList.toggle('user-invalid-fallback', invalid);
        el.classList.toggle('user-valid-fallback', !invalid);
      }
      el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
      linkError(el, invalid);

      if (invalid && announce && announcerRef.current && el.dataset.error) {
        const errNode = document.getElementById(el.dataset.error);
        if (errNode) {
          clearTimeout(announceTimer);
          announcerRef.current.textContent = '';
          announceTimer = setTimeout(() => {
            if (announcerRef.current) announcerRef.current.textContent = errNode.textContent.trim();
          }, 350);
        }
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => el.setAttribute('aria-invalid', 'false'));

    const onBlur = (e) => {
      const st = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      st.hasBlurred = true;
      dirtyState.set(e.target, st);
      syncField(e.target, true);
    };
    const onInput = (e) => {
      const st = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(e.target, st);
      if (e.target.hasAttribute('aria-invalid')) syncField(e.target, false);
    };
    const onInvalid = (e) => {
      dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      syncField(e.target, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupBackdrop();
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
      clearTimeout(announceTimer);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      form.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const refId = `PRG-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedOrder({
      refId,
      name: String(fd.get('name') || '').trim(),
      org: String(fd.get('organization') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      product: String(fd.get('product') || selectedProduct),
      settlement: String(fd.get('settlement') || settlement),
      volume: String(fd.get('volume') || '').trim(),
      notes: String(fd.get('notes') || '').trim(),
    });
  };

  const buildMailto = (o) => {
    const subj = `[PRIMEnergeia LLC · ${o.refId}] ${o.product} — ${o.org}`;
    const body = [
      `Hello Diego / PRIMEnergeia LLC Institutional Desk,`,
      ``,
      `Engagement Reference: ${o.refId}`,
      `Contracting Entity: PRIMEnergeia LLC (Wyoming, USA)`,
      `Preferred Treasury Rail: ${o.settlement}`,
      `• Product / Mandate: ${o.product}`,
      `• Contact: ${o.name}`,
      `• Organization: ${o.org}`,
      `• Work Email: ${o.email}`,
      `• Scope / Volume: ${o.volume || 'To be confirmed on pilot kickoff'}`,
      `• Notes: ${o.notes || 'None'}`,
      ``,
      `Please issue the NDA & Mercury ACH/Wire Commercial Invoice instructions.`,
    ].join('\n');
    return `mailto:diego@primenergeia.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  };

  const copySummary = async (o) => {
    const text = `[${o.refId}] PRIMEnergeia LLC | ${o.product} | ${o.name} (${o.org}) | ${o.email} | ${o.settlement}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      /* ignore */
    }
  };

  const es = lang === 'es';

  return (
    <>
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />
      <dialog
        ref={dialogRef}
        id="commercial-order-dialog"
        className="order-dialog"
        closedby="any"
        aria-labelledby="order-dialog-title"
      >
        <div className="dialog-head">
          <div>
            <div className="eyebrow" style={{ marginBlockEnd: '0.25rem' }}>
              <ShieldCheck size={14} aria-hidden="true" />
              PRIMEnergeia LLC (Wyoming) · Mercury Bank Settlement
            </div>
            <h1 id="order-dialog-title">
              {es ? 'Mesa de Contratación & Pilotos Institucionales' : 'Institutional Engagement & Checkout Desk'}
            </h1>
          </div>
          <button
            type="button"
            className="dialog-close"
            onClick={() => dialogRef.current?.close()}
            aria-label={es ? 'Cerrar ventana' : 'Close dialog'}
          >
            ✕
          </button>
        </div>

        <div className="dialog-body">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.65rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(200,164,93,0.08)',
              border: '1px solid rgba(200,164,93,0.28)',
              fontSize: '0.77rem',
              color: 'var(--text-secondary)',
              marginBlockEnd: '1rem',
            }}
          >
            <Landmark size={16} color="var(--gold)" style={{ flexShrink: 0 }} aria-hidden="true" />
            <span>
              {es
                ? 'Entidad contratante única: PRIMEnergeia LLC (Wyoming, USA). Commercial Invoice con liquidación directa vía Mercury Bank (ACH / Wire / SWIFT).'
                : 'Sole contracting entity: PRIMEnergeia LLC (Wyoming, USA). Commercial Invoice settled directly via Mercury Bank (US ACH / Wire / SWIFT).'}
            </span>
          </div>

          {submittedOrder ? (
            <div>
              <div className="confirm-banner">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBlockEnd: '0.35rem' }}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {es ? `Orden generada · Ref. ${submittedOrder.refId}` : `Engagement generated · Ref. ${submittedOrder.refId}`}
                </div>
                <div>
                  <strong>{submittedOrder.product}</strong> · {submittedOrder.org} ({submittedOrder.settlement})
                </div>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBlockEnd: '1.1rem' }}>
                {es
                  ? 'Envía esta referencia a diego@primenergeia.com para recibir tu NDA, Commercial Invoice de PRIMEnergeia LLC e instrucciones de depósito Mercury en menos de 24 horas.'
                  : 'Dispatch this reference to diego@primenergeia.com to receive your NDA, PRIMEnergeia LLC Commercial Invoice, and Mercury ACH/Wire instructions within 24 hours.'}
              </p>
              <div className="cta-row">
                <a className="btn btn-gold" href={buildMailto(submittedOrder)}>
                  <Mail size={16} aria-hidden="true" />
                  {es ? 'Enviar Orden a diego@primenergeia.com' : 'Dispatch to diego@primenergeia.com'}
                </a>
                <button type="button" className="btn btn-outline" onClick={() => copySummary(submittedOrder)}>
                  <Copy size={15} aria-hidden="true" />
                  {copied ? (es ? 'Copiado ✓' : 'Copied ✓') : es ? 'Copiar Referencia' : 'Copy Reference'}
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="order-product">{es ? 'Producto / Mandato' : 'Product / Mandate'}</label>
                <span id="product-hint" className="hint">{es ? 'Solución SBU a contratar o evaluar' : 'Target SBU solution or pilot'}</span>
                <select
                  id="order-product"
                  name="product"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  aria-describedby="product-hint"
                  required
                >
                  {PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="order-settlement">{es ? 'Método de Pago Fácil (Mercury Bank · PRIMEnergeia LLC)' : 'Easy Payment Rail (Mercury Bank · PRIMEnergeia LLC)'}</label>
                <span id="settle-hint" className="hint">{es ? 'Emitimos link seguro de pago Mercury (ACH / Tarjeta) o instrucciones Wire en < 24h — sin exponer cuentas públicas' : 'We issue a secure Mercury Hosted Payment Link (ACH / Card) or Wire instructions within 24h'}</span>
                <select
                  id="order-settlement"
                  name="settlement"
                  value={settlement}
                  onChange={(e) => setSettlement(e.target.value)}
                  aria-describedby="settle-hint"
                >
                  <option value="Mercury Hosted Payment Link — ACH / Credit Card (USD)">Mercury Hosted Pay Link — ACH / Card (USD · Instant)</option>
                  <option value="Mercury US Domestic Wire — Same-Day (USD)">Mercury US Domestic Wire — Same-Day (USD)</option>
                  <option value="Mercury International SWIFT Wire — Mexico / Global (USD)">Mercury International SWIFT — Mexico / Global (USD)</option>
                  <option value="24h Validation Pilot ($0 · No Payment Required)">24h Validation Pilot ($0 · No Payment Required)</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="order-name">{es ? 'Nombre completo' : 'Full name'}</label>
                <span id="name-hint" className="hint">{es ? 'Socio, PM, Director o responsable técnico' : 'Partner, PM, Director, or technical lead'}</span>
                <input
                  id="order-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  autoFocus
                  aria-describedby="name-hint"
                  data-error="name-error"
                  placeholder="Name / Title"
                />
                <div id="name-error" className="error-msg">
                  <span role="img" aria-label="Error">⚠</span>{' '}
                  {es ? 'Ingresa tu nombre completo (mínimo 2 caracteres).' : 'Enter your full name (at least 2 characters).'}
                </div>
              </div>

              <div className="field">
                <label htmlFor="order-org">{es ? 'Fondo / Despacho / Empresa' : 'Fund / Firm / Organization'}</label>
                <span id="org-hint" className="hint">{es ? 'Razón social o nombre institucional' : 'Legal or institutional name'}</span>
                <input
                  id="order-org"
                  name="organization"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="organization"
                  aria-describedby="org-hint"
                  data-error="org-error"
                  placeholder={es ? 'Ej. Fondo / Despacho Fiscal / EPC Solar' : 'e.g. Institutional Fund / EPC / Tax Firm'}
                />
                <div id="org-error" className="error-msg">
                  <span role="img" aria-label="Error">⚠</span>{' '}
                  {es ? 'Indica el nombre de tu organización.' : 'Enter your organization name.'}
                </div>
              </div>

              <div className="field">
                <label htmlFor="order-email">{es ? 'Correo institucional' : 'Institutional email'}</label>
                <span id="email-hint" className="hint">{es ? 'Formato: nombre@organizacion.com' : 'Format: name@organization.com'}</span>
                <input
                  id="order-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-describedby="email-hint"
                  data-error="email-error"
                  placeholder="partner@firm.com"
                />
                <div id="email-error" className="error-msg">
                  <span role="img" aria-label="Error">⚠</span>{' '}
                  {es ? 'Ingresa un correo válido (usuario@dominio.com).' : 'Enter a valid email address (you@firm.com).'}
                </div>
              </div>

              <div className="field">
                <label htmlFor="order-notes">{es ? 'Alcance / Fecha objetivo (opcional)' : 'Scope / Target timeline (optional)'}</label>
                <textarea
                  id="order-notes"
                  name="notes"
                  rows={2}
                  placeholder={es ? 'Ej. 5 RFCs diciembre, planta 2 MW ERCOT/GDMTH, o solicitud de DDQ...' : 'e.g. 5 RFCs close, 2 MW BESS site, or DDQ call...'}
                />
              </div>

              <div className="cta-row" style={{ justifyContent: 'flex-end', marginBlockStart: '1.15rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => dialogRef.current?.close()}>
                  {es ? 'Cancelar' : 'Cancel'}
                </button>
                <button type="submit" className="btn btn-gold">
                  {es ? 'Generar Orden Comercial LLC →' : 'Generate LLC Order →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}

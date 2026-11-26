import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Copy, Mail, ShieldCheck } from 'lucide-react';

const PRODUCT_OPTIONS = [
  'PRIME-FiscalSAT™ · Piloto de Validación 24h ($0 MXN)',
  'PRIME-FiscalSAT™ · Sprint Cierre Fiscal 2026 ($12,000 MXN)',
  'PRIME-FiscalSAT™ · Despacho Pro 15 RFCs ($25,000 MXN)',
  'PRIME-CodigoRed™ · Diagnóstico CRE RES/550/2021 ($15,000 MXN)',
  'PRIME-Swarm™ · Control Óptimo HJB BESS ($2,500 USD / $35k MXN)',
  'PRIME-CierreSolar™ / PRIME-PPAGuard™ · Licencia Comercial',
  'Eureka Sovereign™ (LLC) · Consulta Institucional / Tear-Sheet LP',
  'Granas Sovereign™ / PRIME Power · Colaboración R&D / IP',
];

export default function OrderDialog({ orderContext, onClose, lang }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const announcerRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(PRODUCT_OPTIONS[0]);
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  // Sync modal open/close cleanly via native showModal() (modern-web-guidance: dialog)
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
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [orderContext]);

  // Native close cleanup + closedby="any" pointerdown/pointerup fallback + ARIA validation sync
  useEffect(() => {
    const dialog = dialogRef.current;
    const form = formRef.current;
    if (!dialog || !form) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Fallback for browsers lacking closedby="any" (e.g. Safari)
    let cleanupBackdrop = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    // ARIA & fallback sync for validate-input-after-interaction
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    let announceTimer = null;

    const linkError = (el, shown) => {
      const errId = el.dataset.error;
      if (!errId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errId);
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

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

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
    const payload = {
      name: String(fd.get('name') || '').trim(),
      org: String(fd.get('organization') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      product: String(fd.get('product') || selectedProduct),
      volume: String(fd.get('volume') || '').trim(),
      notes: String(fd.get('notes') || '').trim(),
    };
    setSubmittedOrder(payload);
  };

  const buildMailto = (o) => {
    const subj = `[PRIMEnergeia Commercial Desk] ${o.product} — ${o.org}`;
    const body = [
      `Hola Diego / Equipo PRIMEnergeia,`,
      ``,
      `Solicito arranque comercial desde www.primenergeia.com:`,
      `• Producto / Paquete: ${o.product}`,
      `• Contacto: ${o.name}`,
      `• Empresa / Despacho: ${o.org}`,
      `• Correo corporativo: ${o.email}`,
      `• Volumen / Alcance: ${o.volume || 'Por definir en piloto'}`,
      `• Notas: ${o.notes || 'Sin comentarios adicionales'}`,
      ``,
      `Quedo atento para coordinar envío seguro / NDA.`,
    ].join('\n');
    return `mailto:diego@primenergeia.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  };

  const copySummary = async (o) => {
    const text = `PRIMEnergeia Order | ${o.product} | ${o.name} (${o.org}) | ${o.email} | ${o.volume} | ${o.notes}`;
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
              {es ? 'Mesa Comercial Directa · SLA < 24h' : 'Direct Commercial Desk · < 24h SLA'}
            </div>
            <h1 id="order-dialog-title">
              {es ? 'Solicitar Piloto o Contratación Directa' : 'Request Pilot or Commercial Engagement'}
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
          {submittedOrder ? (
            <div>
              <div className="confirm-banner">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBlockEnd: '0.35rem' }}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {es ? 'Orden estructurada lista para envío inmediato' : 'Structured commercial order ready to dispatch'}
                </div>
                <div>
                  <strong>{submittedOrder.product}</strong> · {submittedOrder.org} ({submittedOrder.email})
                </div>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBlockEnd: '1.1rem' }}>
                {es
                  ? 'Haz clic abajo para enviar tu solicitud directamente a diego@primenergeia.com con todos los datos precargados (respuesta y NDA en menos de 24 horas).'
                  : 'Click below to dispatch your pre-filled engagement directly to diego@primenergeia.com (response & NDA within 24 hours).'}
              </p>
              <div className="cta-row">
                <a className="btn btn-gold" href={buildMailto(submittedOrder)}>
                  <Mail size={16} aria-hidden="true" />
                  {es ? 'Enviar Solicitud a diego@primenergeia.com' : 'Send to diego@primenergeia.com'}
                </a>
                <button type="button" className="btn btn-outline" onClick={() => copySummary(submittedOrder)}>
                  <Copy size={15} aria-hidden="true" />
                  {copied ? (es ? 'Copiado ✓' : 'Copied ✓') : es ? 'Copiar Resumen' : 'Copy Summary'}
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="order-product">{es ? 'Producto / Paquete' : 'Product / Package'}</label>
                <span id="product-hint" className="hint">
                  {es ? 'Selecciona la solución SBU de interés' : 'Select the target SBU solution'}
                </span>
                <select
                  id="order-product"
                  name="product"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  aria-describedby="product-hint"
                  required
                >
                  {PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="order-name">{es ? 'Nombre completo' : 'Full name'}</label>
                <span id="name-hint" className="hint">
                  {es ? 'Socio, Director o responsable técnico' : 'Partner, Director, or technical lead'}
                </span>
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
                  placeholder="Lic. / Ing. ..."
                />
                <div id="name-error" className="error-msg">
                  <span role="img" aria-label="Error">⚠</span>{' '}
                  {es ? 'Ingresa tu nombre completo (mínimo 2 caracteres).' : 'Enter your full name (at least 2 characters).'}
                </div>
              </div>

              <div className="field">
                <label htmlFor="order-org">{es ? 'Despacho / Empresa' : 'Firm / Organization'}</label>
                <span id="org-hint" className="hint">
                  {es ? 'Nombre comercial o razón social' : 'Company or firm name'}
                </span>
                <input
                  id="order-org"
                  name="organization"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="organization"
                  aria-describedby="org-hint"
                  data-error="org-error"
                  placeholder={es ? 'Ej. Despacho Fiscal CDMX / EPC Solar' : 'e.g. Institutional Partner LLC'}
                />
                <div id="org-error" className="error-msg">
                  <span role="img" aria-label="Error">⚠</span>{' '}
                  {es ? 'Indica el nombre de tu despacho o empresa.' : 'Enter your firm or company name.'}
                </div>
              </div>

              <div className="field">
                <label htmlFor="order-email">{es ? 'Correo corporativo' : 'Work email'}</label>
                <span id="email-hint" className="hint">
                  {es ? 'Formato: socio@tudespacho.com.mx' : 'Format: name@company.com'}
                </span>
                <input
                  id="order-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-describedby="email-hint"
                  data-error="email-error"
                  placeholder="contacto@empresa.com"
                />
                <div id="email-error" className="error-msg">
                  <span role="img" aria-label="Error">⚠</span>{' '}
                  {es ? 'Ingresa un correo válido en formato usuario@dominio.com.' : 'Enter a valid email address (you@company.com).'}
                </div>
              </div>

              <div className="field">
                <label htmlFor="order-volume">{es ? 'Volumen estimado (opcional)' : 'Estimated volume (optional)'}</label>
                <span id="vol-hint" className="hint">
                  {es ? 'Ej. 5 RFCs / 1 planta GDMTH 2 MW / consulta LP' : 'e.g. 5 RFCs / 2 MW BESS site / LP inquiry'}
                </span>
                <input
                  id="order-volume"
                  name="volume"
                  type="text"
                  aria-describedby="vol-hint"
                  placeholder={es ? 'Ej. 5 RFCs cierre diciembre' : 'e.g. 5 corporate RFCs'}
                />
              </div>

              <div className="field">
                <label htmlFor="order-notes">{es ? 'Contexto o fecha objetivo (opcional)' : 'Context or target date (optional)'}</label>
                <textarea
                  id="order-notes"
                  name="notes"
                  rows={2}
                  placeholder={es ? '¿Deseas iniciar con 1 RFC piloto sin costo o NDA previo?' : 'Would you like to begin with a 24h free pilot or NDA?'}
                />
              </div>

              <div className="cta-row" style={{ justifyContent: 'flex-end', marginBlockStart: '1.25rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => dialogRef.current?.close()}>
                  {es ? 'Cancelar' : 'Cancel'}
                </button>
                <button type="submit" className="btn btn-gold">
                  {es ? 'Generar Solicitud Comercial →' : 'Generate Commercial Order →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}

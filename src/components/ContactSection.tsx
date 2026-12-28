import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactSectionProps {
  selectedPlan: string;
  planPulseTick: number;
  onChangeSelectedPlan: (plan: string) => void;
}

const MAKI_OVERRIDE_CSS = `
* {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif !important;
  box-sizing: border-box !important;
}

html,
body {
  margin: 0 !important;
  padding: 0 !important;
  width: 100% !important;
  background: transparent !important;
  color: #003B2A !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  height: auto !important;
  min-height: 0 !important;
}

#clientify-measure,
#clientify-measure [id^="_form_embedformselectorc"],
form,
.form-group,
.field-wrapper,
[class*="card"],
[class*="form-container"],
[class*="form-wrapper"] {
  background: transparent !important;
  background-color: transparent !important;
  box-shadow: none !important;
  border: none !important;
  text-align: left !important;
  max-width: 100% !important;
  width: 100% !important;
}

#clientify-measure form,
form {
  padding: 0 !important;
  margin: 0 !important;
}

.form-group,
[class*="field"],
[class*="row"] {
  margin-bottom: 12px !important;
}

label,
#clientify-measure label,
form label {
  color: #003B2A !important;
  font-weight: 700 !important;
  font-size: 13.5px !important;
  line-height: 1.35 !important;
  margin-bottom: 5px !important;
  display: block !important;
  text-align: left !important;
}

input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]),
select,
textarea,
#clientify-measure input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]),
#clientify-measure select,
#clientify-measure textarea {
  width: 100% !important;
  height: 42px !important;
  background: #FFFFFF !important;
  background-color: #FFFFFF !important;
  color: #003B2A !important;
  border: 1.5px solid rgba(0, 59, 42, 0.16) !important;
  border-radius: 12px !important;
  padding: 8px 14px !important;
  font-size: 14.5px !important;
  line-height: 1.4 !important;
  box-shadow: none !important;
  transition: border-color 0.2s ease, box-shadow 0.2s ease !important;
}

textarea,
#clientify-measure textarea {
  height: auto !important;
  min-height: 84px !important;
}

input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):focus,
select:focus,
textarea:focus,
#clientify-measure input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):focus,
#clientify-measure select:focus,
#clientify-measure textarea:focus {
  border-color: #003B2A !important;
  box-shadow: 0 0 0 3px rgba(187, 244, 59, 0.45) !important;
  outline: none !important;
}

input::placeholder,
textarea::placeholder {
  color: rgba(0, 59, 42, 0.45) !important;
}

/* Preserve intl-tel-input (.iti) Ecuador country-code layout */
.iti {
  width: 100% !important;
  display: block !important;
}

.iti input,
.iti input[type="tel"],
#clientify-measure .iti input,
#clientify-measure .iti input[type="tel"] {
  padding-left: 52px !important;
}

.iti__flag-container {
  border-radius: 12px 0 0 12px !important;
}

.iti__selected-flag,
.iti__country-list button {
  width: auto !important;
  max-width: none !important;
  height: 100% !important;
  background: transparent !important;
  background-color: transparent !important;
  color: #003B2A !important;
  border-radius: 12px 0 0 12px !important;
  padding: 0 8px 0 12px !important;
  margin: 0 !important;
  box-shadow: none !important;
  transform: none !important;
}

/* Primary Maki Pos submit button */
button[type="submit"],
input[type="submit"],
button.btn,
.btn-primary,
form button:not(.iti__selected-flag):not([class*="iti__"]),
#clientify-measure button[type="submit"],
#clientify-measure input[type="submit"],
#clientify-measure button.btn,
#clientify-measure .btn-primary,
#clientify-measure form button:not(.iti__selected-flag):not([class*="iti__"]) {
  width: 100% !important;
  max-width: 100% !important;
  height: 46px !important;
  background: #003B2A !important;
  background-color: #003B2A !important;
  color: #BBF43B !important;
  font-family: 'Plus Jakarta Sans', sans-serif !important;
  font-weight: 700 !important;
  font-size: 15px !important;
  letter-spacing: 0.02em !important;
  border-radius: 9999px !important;
  border: none !important;
  padding: 10px 24px !important;
  margin-top: 8px !important;
  cursor: pointer !important;
  box-shadow: 0 6px 18px rgba(0, 59, 42, 0.16) !important;
  transition: background-color 0.2s ease, transform 0.2s ease !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 8px !important;
}

button[type="submit"]:hover,
input[type="submit"]:hover,
button.btn:hover,
.btn-primary:hover,
form button:not(.iti__selected-flag):not([class*="iti__"]):hover,
#clientify-measure button[type="submit"]:hover,
#clientify-measure input[type="submit"]:hover,
#clientify-measure button.btn:hover,
#clientify-measure .btn-primary:hover,
#clientify-measure form button:not(.iti__selected-flag):not([class*="iti__"]):hover {
  background: #004E38 !important;
  background-color: #004E38 !important;
  transform: translateY(-1px) !important;
}

input[type="checkbox"],
input[type="radio"] {
  accent-color: #003B2A !important;
  cursor: pointer !important;
}

.form-check-label,
label:has(input[type="checkbox"]),
label:has(input[type="radio"]),
small,
p {
  color: rgba(0, 59, 42, 0.82) !important;
  font-weight: 500 !important;
}

.invalid-feedback,
.error,
.text-danger,
[class*="error"],
[role="alert"] {
  color: #DC2626 !important;
  font-size: 12.5px !important;
  font-weight: 600 !important;
}
`;

const CLIENTIFY_SRCDOC = `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <script>
      (function () {
        try {
          var testKey = '__maki_ls_test__';
          window.localStorage.setItem(testKey, '1');
          window.localStorage.removeItem(testKey);
          window.localStorage.removeItem('loadjs');
          window.localStorage.removeItem('unid');
        } catch (err) {
          var store = {};
          var fallbackStorage = {
            getItem: function (key) {
              return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
            },
            setItem: function (key, value) {
              store[String(key)] = String(value);
            },
            removeItem: function (key) {
              delete store[key];
            },
            clear: function () {
              store = {};
            },
            key: function (index) {
              var keys = Object.keys(store);
              return keys[index] || null;
            },
            get length() {
              return Object.keys(store).length;
            }
          };
          try {
            Object.defineProperty(window, 'localStorage', {
              value: fallbackStorage,
              configurable: true
            });
          } catch (_) {}
        }
      })();
    </script>
    <style id="maki-theme-override">${MAKI_OVERRIDE_CSS}</style>
  </head>
  <body>
    <div id="clientify-measure" style="display: flow-root; width: 100%; padding-bottom: 20px;">
      <script type="text/javascript" src="https://api.clientify.net/web-marketing/superforms/script/311922.js"></script>
    </div>
    <script>
      (function () {
        var FORM_ID = '311922';
        var STYLE_ID = 'maki-theme-override';
        var overrideCss = ${JSON.stringify(MAKI_OVERRIDE_CSS)};
        var lastHeight = 0;
        var isRestyling = false;
        var syncScheduled = false;

        function setIfChanged(el, prop, val) {
          if (el.style.getPropertyValue(prop) !== val || el.style.getPropertyPriority(prop) !== 'important') {
            el.style.setProperty(prop, val, 'important');
          }
        }

        function ensureStyleInRoot(container) {
          if (!container) return;
          var styleEl = container.querySelector('#' + STYLE_ID);
          if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = STYLE_ID;
            styleEl.textContent = overrideCss;
            container.appendChild(styleEl);
          } else if (container.lastElementChild !== styleEl) {
            container.appendChild(styleEl);
          }
        }

        function collectRoots(startNode, acc) {
          acc.push(startNode);
          var all = startNode.querySelectorAll('*');
          for (var i = 0; i < all.length; i++) {
            var sr = all[i] && all[i].shadowRoot;
            if (sr) {
              ensureStyleInRoot(sr);
              collectRoots(sr, acc);
            }
          }
          return acc;
        }

        function restyleRoot(scope) {
          var buttons = scope.querySelectorAll('button, input[type="submit"]');
          for (var i = 0; i < buttons.length; i++) {
            var btn = buttons[i];
            if (
              !btn ||
              (btn.classList && btn.classList.contains('iti__selected-flag')) ||
              (btn.closest && (btn.closest('.iti__selected-flag') || btn.closest('.iti__flag-container') || btn.closest('.iti__country-list')))
            ) {
              continue;
            }
            setIfChanged(btn, 'width', '100%');
            setIfChanged(btn, 'height', '46px');
            setIfChanged(btn, 'background', '#003B2A');
            setIfChanged(btn, 'background-color', '#003B2A');
            setIfChanged(btn, 'color', '#BBF43B');
            setIfChanged(btn, 'border-radius', '9999px');
            setIfChanged(btn, 'font-family', "'Plus Jakarta Sans', sans-serif");
            setIfChanged(btn, 'font-weight', '700');
            setIfChanged(btn, 'font-size', '15px');
            setIfChanged(btn, 'border', 'none');
          }

          var inputs = scope.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input:not([type])');
          for (var j = 0; j < inputs.length; j++) {
            var inp = inputs[j];
            if (!inp) continue;
            setIfChanged(inp, 'border-radius', '12px');
            setIfChanged(inp, 'height', '42px');
            setIfChanged(inp, 'border', '1.5px solid rgba(0, 59, 42, 0.16)');
            if (inp.closest && inp.closest('.iti')) {
              setIfChanged(inp, 'padding-left', '52px');
            }
          }
        }

        function measureAndPost() {
          var measureEl = document.getElementById('clientify-measure');
          if (!measureEl) return;
          var newHeight = Math.ceil(measureEl.offsetHeight);
          if (newHeight > 60 && Math.abs(newHeight - lastHeight) > 4) {
            lastHeight = newHeight;
            window.parent.postMessage({ type: 'clientify-height', formId: FORM_ID, height: newHeight }, '*');
          }
        }

        function syncForm() {
          if (isRestyling) return;
          isRestyling = true;
          try {
            ensureStyleInRoot(document.head);
            var roots = collectRoots(document, []);
            for (var i = 0; i < roots.length; i++) {
              restyleRoot(roots[i]);
            }
          } finally {
            isRestyling = false;
          }
          measureAndPost();
        }

        function scheduleSync() {
          if (syncScheduled) return;
          syncScheduled = true;
          window.requestAnimationFrame(function () {
            syncScheduled = false;
            syncForm();
          });
        }

        var measureContainer = document.getElementById('clientify-measure');

        if (measureContainer && typeof ResizeObserver !== 'undefined') {
          try {
            var ro = new ResizeObserver(function () {
              measureAndPost();
            });
            ro.observe(measureContainer);
          } catch (_) {}
        }

        if (measureContainer && typeof MutationObserver !== 'undefined') {
          try {
            var mo = new MutationObserver(function () {
              if (!isRestyling) {
                scheduleSync();
              }
            });
            mo.observe(measureContainer, { childList: true, subtree: true, attributes: true });
          } catch (_) {}
        }

        window.addEventListener('resize', measureAndPost);
        document.addEventListener('click', function () {
          window.setTimeout(syncForm, 150);
        });
        window.addEventListener('load', syncForm);

        syncForm();

        var elapsed = 0;
        var intervalId = window.setInterval(function () {
          elapsed += 250;
          syncForm();
          if (elapsed >= 5000) {
            window.clearInterval(intervalId);
          }
        }, 250);
      })();
    </script>
  </body>
</html>`;

function ClientifyIframeEmbed() {
  const [iframeHeight, setIframeHeight] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 520 : 480
  );
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const data = event.data;
      if (
        !data ||
        typeof data !== 'object' ||
        data.type !== 'clientify-height' ||
        data.formId !== '311922'
      ) {
        return;
      }
      const rawHeight = Number(data.height);
      if (!Number.isFinite(rawHeight) || rawHeight <= 0) {
        return;
      }
      const nextHeight = Math.max(440, Math.min(Math.ceil(rawHeight) + 16, 950));
      setIframeHeight(nextHeight);
      setIsLoaded(true);
    };

    window.addEventListener('message', handleMessage);

    // 4.5-second fallback so the iframe is always revealed even if Clientify finishes silently
    const fallbackTimer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 4500);

    return () => {
      window.removeEventListener('message', handleMessage);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="relative w-full rounded-[24px] p-4 sm:p-6 md:p-7 bg-[#F4F9F5] border border-[#003B2A]/12 shadow-sm">
      {!isLoaded && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 z-10 rounded-[24px] bg-[#F4F9F5]/95 backdrop-blur-[1px] flex flex-col items-center justify-center gap-4 p-4 sm:p-6 md:p-7"
        >
          <div className="w-full max-w-md space-y-3 opacity-60" aria-hidden="true">
            <div className="h-[42px] rounded-[12px] bg-[#003B2A]/8 animate-pulse" />
            <div className="h-[42px] rounded-[12px] bg-[#003B2A]/8 animate-pulse" />
            <div className="h-[42px] rounded-[12px] bg-[#003B2A]/8 animate-pulse" />
            <div className="h-[46px] rounded-full bg-[#003B2A]/15 animate-pulse mt-2" />
          </div>
          <div className="inline-flex items-center gap-2.5 text-[#003B2A]">
            <span
              className="inline-block w-5 h-5 rounded-full border-2 border-[#003B2A]/20 border-t-[#003B2A] animate-spin"
              aria-hidden="true"
            />
            <span className="font-label text-sm font-semibold text-[#003B2A]/85">
              Cargando formulario de demo...
            </span>
          </div>
        </div>
      )}

      <iframe
        srcDoc={CLIENTIFY_SRCDOC}
        title="Formulario de solicitud de demo Maki Pos"
        className="w-full border-0 bg-transparent block transition-[height] duration-200"
        style={{ height: `${iframeHeight}px` }}
      />
    </div>
  );
}

export function ContactSection(_props: ContactSectionProps) {
  const reveal = useScrollReveal();

  return (
    <section id="contacto" className="bg-surface-white py-10 sm:py-14 lg:py-16">
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          ref={reveal.ref}
          className={`reveal-item ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start`}
        >
          {/* Left Direct Contact Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-surface-mint text-forest-deep font-label text-label-sm mb-2">
                ASESORÍA PERSONALIZADA
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-forest-deep text-balance mb-2.5">
                Agenda tu demo gratuita hoy
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Conversa con un especialista de Maki y descubre cómo simplificar tus ventas, inventarios y facturación electrónica.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-full bg-surface-mint text-forest-deep inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div>
                  <h3 className="font-title text-title-md text-forest-deep">Oficinas</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Quito (Edificio Zaigen, of. 515) y Latacunga. Atención en Ecuador y Perú.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-full bg-surface-mint text-forest-deep inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    schedule
                  </span>
                </span>
                <div>
                  <h3 className="font-title text-title-md text-forest-deep">Horario de atención</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Lunes a viernes de 08:30 a 18:00.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1 w-full sm:w-auto">
              <a
                href="https://wa.me/593984462763"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-brand text-forest-deep font-label text-label-lg text-center transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                  chat
                </span>
                <span>Escribir por WhatsApp directo (+593 98 446 2763)</span>
              </a>
            </div>
          </div>

          {/* Right Lead-Capture Form (Clientify Superform 311922 via auto-resizing srcDoc iframe) (7 cols) */}
          <div className="lg:col-span-7 w-full min-w-0">
            <ClientifyIframeEmbed />
          </div>
        </div>
      </div>
    </section>
  );
}

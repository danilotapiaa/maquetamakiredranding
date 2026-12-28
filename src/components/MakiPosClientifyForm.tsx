import { useEffect, useState } from 'react';

const MAKI_POS_OVERRIDE_CSS = `
* {
  font-family: 'Mulish', 'Outfit', system-ui, -apple-system, sans-serif !important;
  box-sizing: border-box !important;
}

html,
body {
  margin: 0 !important;
  padding: 0 !important;
  background: transparent !important;
  color: #003B2A !important;
  overflow: hidden !important;
  height: auto !important;
  min-height: 0 !important;
}

#clientify-root,
#clientify-root [id^="_form_embedformselectorc"],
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

#clientify-root form,
form {
  padding: 0 0 8px 0 !important;
  margin: 0 !important;
}

.form-group,
[class*="field"],
[class*="row"] {
  margin-bottom: 12px !important;
}

label,
#clientify-root label,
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
#clientify-root input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]),
#clientify-root select,
#clientify-root textarea {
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
#clientify-root textarea {
  height: auto !important;
  min-height: 84px !important;
}

input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):focus,
select:focus,
textarea:focus,
#clientify-root input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):focus,
#clientify-root select:focus,
#clientify-root textarea:focus {
  border-color: #003B2A !important;
  box-shadow: 0 0 0 3px rgba(187, 244, 59, 0.45) !important;
  outline: none !important;
}

input::placeholder,
textarea::placeholder {
  color: rgba(0, 59, 42, 0.45) !important;
}

.iti {
  width: 100% !important;
  display: block !important;
}

.iti input,
.iti input[type="tel"],
#clientify-root .iti input,
#clientify-root .iti input[type="tel"] {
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

button[type="submit"],
input[type="submit"],
button.btn,
.btn-primary,
form button:not(.iti__selected-flag):not([class*="iti__"]),
#clientify-root button[type="submit"],
#clientify-root input[type="submit"],
#clientify-root button.btn,
#clientify-root .btn-primary,
#clientify-root form button:not(.iti__selected-flag):not([class*="iti__"]) {
  width: 100% !important;
  max-width: 100% !important;
  height: 46px !important;
  background: #003B2A !important;
  background-color: #003B2A !important;
  color: #BBF43B !important;
  font-family: 'Outfit', 'Mulish', sans-serif !important;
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
#clientify-root button[type="submit"]:hover,
#clientify-root input[type="submit"]:hover,
#clientify-root button.btn:hover,
#clientify-root .btn-primary:hover,
#clientify-root form button:not(.iti__selected-flag):not([class*="iti__"]):hover {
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

const CLIENTIFY_311924_SRCDOC = `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <script>
      (function () {
        try {
          var testKey = '__maki_pos_ls_test__';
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
    <style id="maki-pos-theme-override">${MAKI_POS_OVERRIDE_CSS}</style>
  </head>
  <body>
    <div id="clientify-root"><script type="text/javascript" src="https://api.clientify.net/web-marketing/superforms/script/311924.js"></script></div>
    <script>
      (function () {
        var STYLE_ID = 'maki-pos-theme-override';
        var overrideCss = ${JSON.stringify(MAKI_POS_OVERRIDE_CSS)};
        var lastHeight = 0;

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
            btn.style.setProperty('width', '100%', 'important');
            btn.style.setProperty('height', '46px', 'important');
            btn.style.setProperty('background', '#003B2A', 'important');
            btn.style.setProperty('background-color', '#003B2A', 'important');
            btn.style.setProperty('color', '#BBF43B', 'important');
            btn.style.setProperty('border-radius', '9999px', 'important');
            btn.style.setProperty('font-family', "'Outfit', 'Mulish', sans-serif", 'important');
            btn.style.setProperty('font-weight', '700', 'important');
            btn.style.setProperty('font-size', '15px', 'important');
            btn.style.setProperty('border', 'none', 'important');
          }

          var inputs = scope.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input:not([type]), select');
          for (var j = 0; j < inputs.length; j++) {
            var inp = inputs[j];
            if (!inp) continue;
            inp.style.setProperty('border-radius', '12px', 'important');
            inp.style.setProperty('height', '42px', 'important');
            inp.style.setProperty('border', '1.5px solid rgba(0, 59, 42, 0.16)', 'important');
            if (inp.closest && inp.closest('.iti')) {
              inp.style.setProperty('padding-left', '52px', 'important');
            }
          }
        }

        function findInnerForm(roots) {
          for (var i = 0; i < roots.length; i++) {
            var form = roots[i].querySelector('form');
            if (form) return form;
          }
          return null;
        }

        function syncForm() {
          ensureStyleInRoot(document.head);
          var roots = collectRoots(document, []);
          for (var i = 0; i < roots.length; i++) {
            restyleRoot(roots[i]);
          }

          var form = findInnerForm(roots);
          var rootEl = document.getElementById('clientify-root');
          var measureEl = form || rootEl;
          if (!measureEl) return;

          var rect = measureEl.getBoundingClientRect();
          var scrollH = Math.max(
            Math.ceil(rect.height),
            document.body ? document.body.scrollHeight : 0,
            rootEl ? rootEl.scrollHeight : 0
          );

          if (scrollH > 80) {
            var clamped = Math.max(400, Math.min(scrollH + 10, 480));
            if (Math.abs(clamped - lastHeight) > 2) {
              lastHeight = clamped;
              window.parent.postMessage({ type: 'clientify-maki-pos-height', height: clamped }, '*');
            }
          }
        }

        syncForm();
        window.addEventListener('load', syncForm);

        if (typeof ResizeObserver !== 'undefined') {
          try {
            var ro = new ResizeObserver(function () {
              syncForm();
            });
            ro.observe(document.body);
          } catch (_) {}
        }

        var elapsed = 0;
        var intervalId = window.setInterval(function () {
          elapsed += 250;
          syncForm();
          if (elapsed >= 6000) {
            window.clearInterval(intervalId);
          }
        }, 250);
      })();
    </script>
  </body>
</html>`;

export function MakiPosClientifyForm() {
  const [iframeHeight, setIframeHeight] = useState(430);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== 'object' || data.type !== 'clientify-maki-pos-height') {
        return;
      }
      const rawHeight = Number(data.height);
      if (!Number.isFinite(rawHeight) || rawHeight <= 0) {
        return;
      }
      const nextHeight = Math.max(400, Math.min(Math.ceil(rawHeight), 480));
      setIframeHeight(nextHeight);
      setIsLoaded(true);
    };

    window.addEventListener('message', handleMessage);

    const fallbackTimer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 4500);

    return () => {
      window.removeEventListener('message', handleMessage);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-[#F4F9F5] border border-[#003B2A]/12 rounded-[24px] p-5 sm:p-6 shadow-sm">
      {!isLoaded && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 z-10 bg-[#F4F9F5]/95 backdrop-blur-[1px] flex flex-col items-center justify-center gap-4 p-5 sm:p-6"
        >
          <div className="w-full max-w-md space-y-3 opacity-60" aria-hidden="true">
            <div className="h-[42px] rounded-[12px] bg-[#003B2A]/8 animate-pulse" />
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
              Cargando formulario de demo Maki Pos...
            </span>
          </div>
        </div>
      )}

      <iframe
        srcDoc={CLIENTIFY_311924_SRCDOC}
        title="Formulario de solicitud de demo Maki Pos"
        className="w-full border-0 bg-transparent block transition-[height] duration-200"
        style={{ height: `${iframeHeight}px` }}
        scrolling="no"
      />
    </div>
  );
}

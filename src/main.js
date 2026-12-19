import './styles.css';

const panels = {
  loading: document.querySelector('#loading-state'),
  empty: document.querySelector('#empty-state'),
  error: document.querySelector('#error-state'),
  stale: document.querySelector('#stale-state'),
  data: document.querySelector('#data-state'),
};

/** @param {keyof typeof panels} state */
function showState(state) {
  for (const [name, panel] of Object.entries(panels)) {
    panel.classList.toggle('is-visible', name === state);
  }
}

function applyTheme() {
  const color = getComputedStyle(document.documentElement).getPropertyValue('--brand-blue').trim();
  const heading = document.querySelector('.heading');
  if (heading && color) heading.style.color = color;
}

function initializeFdc3() {
  if (typeof window.fdc3 === 'undefined') return;
  try {
    window.fdc3.addContextListener('fdc3.instrument', (_context) => {
      try {
        // The static heading has no instrument-dependent content to update.
      } catch {
        // Keep the widget usable if a context callback fails.
      }
    });
  } catch {
    // Interop is optional in preview and standalone contexts.
  }
}

showState('data');
applyTheme();
initializeFdc3();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
colorScheme.addEventListener('change', applyTheme);
const themeObserver = new MutationObserver(applyTheme);
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

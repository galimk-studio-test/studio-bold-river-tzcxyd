import './styles.css';

const panels = {
  loading: document.querySelector('#loading-panel'),
  empty: document.querySelector('#empty-panel'),
  error: document.querySelector('#error-panel'),
  stale: document.querySelector('#stale-panel'),
  data: document.querySelector('#data-panel'),
};
const heading = document.querySelector('#heading');

/** Show exactly one widget state. @param {'loading'|'empty'|'error'|'stale'|'data'} state */
function showState(state) {
  for (const [name, panel] of Object.entries(panels)) {
    panel.classList.toggle('is-visible', name === state);
  }
}

function applyTheme() {
  const green = getComputedStyle(document.documentElement).getPropertyValue('--brand-green').trim();
  if (green) heading.style.color = green;
}

// Initialize a visible state synchronously, then render this static widget.
showState('loading');
applyTheme();
showState('data');

// Keep the heading's resolved theme color current when the platform or OS theme changes.
const themeObserver = new MutationObserver(applyTheme);
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
if (typeof colorScheme.addEventListener === 'function') {
  colorScheme.addEventListener('change', applyTheme);
} else {
  colorScheme.addListener(applyTheme);
}

// FDC3 is optional in preview and not needed for this static, non-entity widget.
// Check presence safely without registering unrelated context listeners.
if (typeof window.fdc3 !== 'undefined') {
  // No instrument, date-range, or other context is relevant to this heading-only widget.
}

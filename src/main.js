import './styles.css';

const heading = document.querySelector('#heading');

function applyTheme() {
  const green = getComputedStyle(document.documentElement).getPropertyValue('--brand-green').trim();
  heading.style.color = green;
}

applyTheme();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
if (typeof colorScheme.addEventListener === 'function') {
  colorScheme.addEventListener('change', applyTheme);
} else {
  colorScheme.addListener(applyTheme);
}

const themeObserver = new MutationObserver(applyTheme);
themeObserver.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});

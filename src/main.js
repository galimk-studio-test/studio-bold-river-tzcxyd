import './styles.css';

const heading = document.querySelector('#heading');

/** Re-resolve the theme token whenever the platform or OS theme changes. */
function applyThemeColors() {
  if (!heading) return;
  heading.style.color = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-destructive')
    .trim();
}

applyThemeColors();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
colorScheme.addEventListener('change', applyThemeColors);

const themeObserver = new MutationObserver(applyThemeColors);
themeObserver.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});

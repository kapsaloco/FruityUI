const reduceBackground = document.querySelector<HTMLInputElement>('#reduce-background')!;
const transparencyPreference = window.matchMedia('(prefers-reduced-transparency: reduce)');
const backgroundKey = 'fruityui-showcase-reduce-background';
let backgroundPreference: boolean | undefined;
try {
  const saved = localStorage.getItem(backgroundKey);
  if (saved === 'true' || saved === 'false') backgroundPreference = saved === 'true';
} catch {
  // The control still works if browser policy blocks storage for local files.
}

function updateBackground() {
  const reduced = backgroundPreference ?? transparencyPreference.matches;
  reduceBackground.checked = reduced;
  document.body.toggleAttribute('data-reference-wallpaper', !reduced);
}

reduceBackground.addEventListener('change', () => {
  backgroundPreference = reduceBackground.checked;
  updateBackground();
  try {
    localStorage.setItem(backgroundKey, String(backgroundPreference));
  } catch {
    // Keep the choice for this page when local storage is unavailable.
  }
});
transparencyPreference.addEventListener('change', updateBackground);
updateBackground();

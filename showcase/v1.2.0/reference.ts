import releaseNotes from '../../CHANGELOG.md?raw';
import { FRUITY_UI_LABEL } from '../version';

document.title = `FruityUI ${FRUITY_UI_LABEL} · Components`;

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

const search = document.querySelector<HTMLInputElement>('#find-component')!;
const index = document.querySelector('.reference-index')!;
const empty = document.querySelector<HTMLElement>('#component-search-status')!;

function headingLink(heading: HTMLElement) {
  const link = document.createElement('a');
  link.href = '#' + heading.id;
  link.textContent = heading.textContent;
  return link;
}

const groups = Array.from(document.querySelectorAll<HTMLElement>('.reference-category'), category => {
  const title = category.querySelector<HTMLElement>(':scope > h2')!;
  const group = document.createElement('div');
  const list = document.createElement('ul');
  group.append(headingLink(title), list);
  index.append(group);
  const entries = Array.from(category.querySelectorAll<HTMLElement>('[data-component-title]'), heading => {
    const item = document.createElement('li');
    item.append(headingLink(heading));
    list.append(item);
    const example = heading.closest('section')!;
    const classes = Array.from(example.querySelectorAll('[class]'))
      .flatMap(element => Array.from(element.classList))
      .filter(name => name.startsWith('fr-'));
    const terms = [title.textContent, heading.textContent, ...classes].join(' ').toLowerCase();
    return { item, terms };
  });
  return { group, entries };
});

search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  const words = query.split(/\s+/);
  for (const { group, entries } of groups) {
    for (const { item, terms } of entries) item.hidden = !words.every(word => terms.includes(word));
    group.hidden = entries.every(({ item }) => item.hidden);
  }
  empty.hidden = groups.some(({ group }) => !group.hidden);
});

const examples: Record<string, { selectors: string[]; usage?: string }> = {
  'foundation-tokens': { selectors: ['.reference-type-example'] },
  'window-chrome': {
    selectors: ['.fr-titlebar'],
    usage: 'Wire the caption buttons to your host window’s actions.',
  },
  'brand-and-panels': { selectors: ['.fr-brand', '.fr-section-heading'] },
  'headers-title': { selectors: ['.fr-panel-header', '.fr-toolbar'] },
  'scroll-title': { selectors: ['.fr-disclosure--glass'] },
  'status-title': { selectors: ['.fr-footer'] },
  buttons: { selectors: ['.fr-button'] },
  forms: { selectors: ['.fr-field'] },
  choices: { selectors: ['.fr-fieldset'] },
  'glass-select-title': {
    selectors: ['.fr-field'],
    usage: 'Call enhanceSelect() with the native select after mounting this markup.',
  },
  'password-visibility': {
    selectors: ['[data-fr-open-dialog]', '#preview-pin-dialog'],
    usage: 'Call initFruity() to wire the dialog and visibility toggle.',
  },
  'color-controls-title': {
    selectors: ['.preview-color-controls', '.fr-contrast-sample'],
    usage: 'Bind the controls with bindSaturationValue() and bindHueKeyboard(), and pass your color state to paintSaturationValue().',
  },
  'tabs-title': { selectors: ['[data-fr-tabs]', '.fr-fieldset'], usage: 'Call initFruity() to activate the tabs.' },
  'variants-title': { selectors: ['[data-fr-tabs]', '.fr-fieldset'], usage: 'Call initFruity() to activate the tabs.' },
  disclosures: { selectors: ['.fr-disclosure'] },
  feedback: { selectors: ['.fr-status', '.fr-verdict'] },
  'feedback-11-title': { selectors: ['.fr-field', '.fr-action-notice', '.fr-status-strip'] },
  'progress-examples': { selectors: ['.fr-task__progress'] },
  overlays: {
    selectors: ['[data-fr-open-dialog]', '#preview-dialog', '[data-fr-tooltip]', '#preview-tooltip', '[data-preview-toast]'],
    usage: 'Call initFruity() for dialogs and tooltips. Use showFruityToast() with your notification region and message.',
  },
  'scroll-dialog-example-title': {
    selectors: ['[data-fr-open-dialog]', '#scroll-dialog-demo'],
    usage: 'Call initFruity() to wire the dialog opener.',
  },
  'file-results': { selectors: ['.fr-verdict'], usage: 'Update the verdict state and file details from your app.' },
  'list-rows': { selectors: ['.fr-list'] },
  'row-demo-heading': {
    selectors: ['[data-preview-selectable-rows] > .fr-list-row:first-of-type'],
    usage: 'Update aria-pressed in your app when a row is selected.',
  },
  'empty-state': { selectors: ['.fr-empty--inline'] },
};

for (const [headingId, { selectors, usage }] of Object.entries(examples)) {
  const section = document.getElementById(headingId)?.closest('section');
  if (!section) continue;
  const markup = selectors.flatMap(selector => Array.from(section.querySelectorAll(selector), element => {
    const snippet = element.cloneNode(true) as Element;
    for (const image of snippet.querySelectorAll('img')) image.setAttribute('src', './fruity-file.svg');
    return snippet.outerHTML;
  })).join('\n\n');
  if (!markup) continue;

  const details = document.createElement('details');
  details.className = 'fr-disclosure reference-markup';
  const summary = document.createElement('summary');
  summary.textContent = 'Show code';
  const body = document.createElement('div');
  body.className = 'fr-disclosure__body preview-stack';
  const source = document.createElement('pre');
  source.tabIndex = 0;
  source.textContent = markup;
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'fr-button fr-button--compact';
  copy.textContent = 'Copy markup';
  const status = document.createElement('span');
  status.className = 'fr-help';
  status.setAttribute('role', 'status');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(markup);
      status.textContent = 'Copied.';
    } catch {
      source.focus();
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      status.textContent = 'Markup selected. Use your keyboard shortcut to copy.';
    }
  });
  if (usage) {
    const hint = document.createElement('p');
    hint.className = 'fr-help';
    hint.textContent = usage;
    body.append(hint);
  }
  const actions = document.createElement('div');
  actions.className = 'preview-row';
  actions.append(copy, status);
  body.append(actions, source);
  details.append(summary, body);
  section.append(details);
}

const notes = document.querySelector('[data-release-notes]')!;
for (const entry of releaseNotes.split(/^## /m).slice(1)) {
  const [version, ...body] = entry.trim().split('\n');
  const heading = document.createElement('h3');
  heading.className = 'fr-subheading';
  heading.textContent = version;
  const list = document.createElement('ul');
  for (const bullet of body.join('\n').split(/^- /m).slice(1)) {
    const item = document.createElement('li');
    item.textContent = bullet.replace(/\s+/g, ' ').trim().replace(/`/g, '');
    list.append(item);
  }
  notes.append(heading);
  if (list.childElementCount) notes.append(list);
}

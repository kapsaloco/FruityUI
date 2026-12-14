const examples: Record<string, { selectors: string[]; usage?: string }> = {
  'request-picker-title': { selectors: ['.fr-segments--vertical-green'] },
  'attached-tabs-title': { selectors: ['[data-fr-tabs]'], usage: 'Call initFruity() to wire the tabs.' },
  'underlined-options-title': { selectors: ['.fr-segments--underline'] },
  'request-composer-title': {
    selectors: ['.fr-request-composer'],
    usage: 'Call enhanceSelect() with the method select. Handle form submission in your app.',
  },
  'request-headers-title': {
    selectors: ['.fr-key-value-list'],
    usage: 'Manage row actions and read the enabled key and value pairs in your app.',
  },
  'http-response-title': {
    selectors: ['.fr-http-viewer'],
    usage: 'Call initFruity() to wire the tabs. Update the metrics, headers, and body from your app.',
  },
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

export function initExampleMarkup() {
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
}

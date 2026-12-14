import { enhanceSelect } from '../../src/index';

const fixtures = [
  { id: 'status', method: 'GET', path: '/status', status: '200 OK' },
  { id: 'echo', method: 'POST', path: '/echo', status: '200 OK' },
  { id: 'missing', method: 'GET', path: '/missing', status: '404 Not Found' },
];

export function initHttpWorkflow() {
  const controller = new AbortController();
  const { signal } = controller;
  const picker = document.querySelector<HTMLFieldSetElement>('#request-picker')!;
  const form = document.querySelector<HTMLFormElement>('#request-form')!;
  const method = document.querySelector<HTMLSelectElement>('#request-method')!;
  const url = document.querySelector<HTMLInputElement>('#request-url')!;
  const syncMethod = enhanceSelect(method);

  function selectedFixture() {
    const selected = picker.querySelector<HTMLInputElement>('input:checked')!;
    return fixtures.find(fixture => fixture.id === selected.value)!;
  }

  picker.addEventListener('change', () => {
    const fixture = selectedFixture();
    method.value = fixture.method;
    syncMethod();
    url.value = 'https://example.test' + fixture.path;
  }, { signal });

  const requestHeaders = document.querySelector<HTMLElement>('#request-headers')!;
  const rowTemplate = requestHeaders.firstElementChild!.cloneNode(true) as HTMLElement;
  const addHeader = document.querySelector<HTMLButtonElement>('#add-header')!;

  addHeader.addEventListener('click', () => {
    const row = rowTemplate.cloneNode(true) as HTMLElement;
    const fields = row.querySelectorAll('input');
    fields[1].value = '';
    fields[2].value = '';
    requestHeaders.append(row);
    fields[1].focus();
  }, { signal });

  requestHeaders.addEventListener('click', event => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    target.closest('.fr-key-value-row')?.remove();
    addHeader.focus();
  }, { signal });

  const responseStatus = document.querySelector('#response-status')!;
  const responseTitle = document.querySelector<HTMLElement>('#http-response-title')!;
  const responseSize = document.querySelector('#response-size')!;
  const responseHeaders = document.querySelector<HTMLDListElement>('#response-headers')!;
  const responseHeadersEmpty = document.querySelector<HTMLElement>('#response-headers-empty')!;
  const responseBody = document.querySelector('#response-body')!;
  const responseFormat = document.querySelector<HTMLFieldSetElement>('#response-format')!;
  const encoder = new TextEncoder();
  let body: object | undefined;

  function renderBody() {
    const format = responseFormat.querySelector<HTMLInputElement>('input:checked')!;
    responseBody.textContent = JSON.stringify(body, null, format.value === 'pretty' ? 2 : 0);
  }

  responseFormat.addEventListener('change', renderBody, { signal });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const fixture = selectedFixture();
    const headers: [string, string][] = [];
    for (const row of requestHeaders.children) {
      const [enabled, key, value] = row.querySelectorAll('input');
      const name = key.value.trim();
      if (enabled.checked && name) headers.push([name, value.value]);
    }

    if (fixture.id === 'echo') {
      body = { method: method.value, url: url.value, headers };
    } else if (fixture.id === 'missing') {
      body = { error: 'Resource not found', url: url.value };
    } else {
      body = { status: 'available', url: url.value };
    }

    const bytes = encoder.encode(JSON.stringify(body)).length;
    responseStatus.textContent = fixture.status;
    responseSize.textContent = `${bytes} B · Simulated response`;
    responseHeaders.replaceChildren();
    for (const [name, value] of [['Content-Type', 'application/json'], ['Content-Length', String(bytes)]]) {
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = name;
      description.textContent = value;
      responseHeaders.append(term, description);
    }
    responseHeaders.hidden = false;
    responseHeadersEmpty.hidden = true;
    responseFormat.disabled = false;
    renderBody();
    responseTitle.focus();
  }, { signal });

  return () => controller.abort();
}

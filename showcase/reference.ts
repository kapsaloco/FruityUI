import './reference-background';
import releaseNotes from '../CHANGELOG.md?raw';
import { initExampleMarkup } from './example-markup';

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

initExampleMarkup();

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

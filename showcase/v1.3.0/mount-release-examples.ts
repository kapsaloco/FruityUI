import markup from './release-examples.html?raw';

const releasePage = document.querySelector('#http-workflow');
const template = document.createElement('template');
template.innerHTML = markup;

for (const example of Array.from(template.content.querySelectorAll<HTMLElement>('[data-category]'))) {
  const heading = example.querySelector('[data-component-title]')!;
  const badge = document.createElement('span');
  badge.className = 'fr-badge--subtle release-new';
  badge.textContent = 'New';
  heading.append(' ', badge);

  const category = releasePage ?? document.getElementById(example.dataset.category!)!.parentElement!;
  category.append(example);
}

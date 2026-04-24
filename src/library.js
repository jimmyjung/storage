// 모듈 라이브러리 사이드바 — 카테고리별 그리드, 드래그로 캔버스에 배치
import { modulesByCategory } from './modules.js';

export function mountLibrary(root) {
  const cats = modulesByCategory();
  root.innerHTML = `
    <div class="lib-header">
      <h2>모듈 라이브러리</h2>
      <input type="search" placeholder="모듈 검색…" class="lib-search" />
    </div>
    <div class="lib-body"></div>
  `;

  const body = root.querySelector('.lib-body');
  const search = root.querySelector('.lib-search');

  function render(filter = '') {
    const q = filter.trim().toLowerCase();
    body.innerHTML = cats.map((cat) => {
      const items = cat.items.filter((m) =>
        !q || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)
      );
      if (!items.length) return '';
      return `
        <section class="lib-category" data-cat="${cat.id}">
          <h3 style="--cat-color:${cat.color}">
            <span class="lib-chip" style="background:${cat.color}"></span>
            ${cat.label}
            <span class="lib-count">${items.length}</span>
          </h3>
          <div class="lib-grid">
            ${items.map((m) => `
              <div class="lib-item" draggable="true" data-id="${m.id}" title="${m.desc}">
                <div class="lib-icon" style="color:${m.color}">${m.icon}</div>
                <div class="lib-name">${m.name}</div>
                <div class="lib-size">${m.width}×${m.depth}×${m.height}mm</div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }).join('');

    body.querySelectorAll('.lib-item').forEach((el) => {
      el.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('application/x-playground-module', el.dataset.id);
        e.dataTransfer.effectAllowed = 'copy';
        el.classList.add('dragging');
      });
      el.addEventListener('dragend', () => el.classList.remove('dragging'));
    });
  }

  search.addEventListener('input', () => render(search.value));
  render();
}

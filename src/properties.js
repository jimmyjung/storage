// 속성 패널 — 선택 모듈의 속성 편집 + 사이트 치수 + 디자인 요약
import { state, subscribe, updateInstance, removeInstance, setSite } from './state.js';
import { findModule, findCategory } from './modules.js';

export function mountProperties(root) {
  subscribe(() => render(root));
  render(root);
}

function render(root) {
  const { site, items, selectedId } = state;
  const selected = items.find((i) => i.id === selectedId);
  const mod = selected ? findModule(selected.moduleId) : null;
  const cat = mod ? findCategory(mod.category) : null;

  // 디자인 요약 — 카테고리별 개수
  const summary = new Map();
  for (const it of items) {
    const m = findModule(it.moduleId);
    if (!m) continue;
    summary.set(m.category, (summary.get(m.category) || 0) + 1);
  }
  const CATS = ['structure','slide','climb','transit','motion','sensory'];
  const summaryHTML = CATS.map((cid) => {
    const c = findCategory(cid);
    const n = summary.get(cid) || 0;
    return `<li><span class="chip" style="background:${c.color}"></span>${c.label}<b>${n}</b></li>`;
  }).join('');

  root.innerHTML = `
    <div class="prop-section">
      <h3>부지 설정</h3>
      <label>이름<input type="text" data-site="name" value="${escapeHTML(site.name)}"/></label>
      <div class="prop-row">
        <label>가로(mm)<input type="number" data-site="width" min="2000" max="50000" step="500" value="${site.width}"/></label>
        <label>세로(mm)<input type="number" data-site="depth" min="2000" max="50000" step="500" value="${site.depth}"/></label>
      </div>
    </div>

    <div class="prop-section">
      <h3>디자인 요약</h3>
      <ul class="summary">
        ${summaryHTML}
      </ul>
      <div class="summary-total">배치된 모듈 <b>${items.length}</b>개</div>
    </div>

    <div class="prop-section prop-selection">
      <h3>선택 모듈</h3>
      ${selected ? `
        <div class="sel-head">
          <span class="chip" style="background:${cat.color}"></span>
          <strong>${mod.name}</strong>
          <span class="sel-id">${selected.id}</span>
        </div>
        <p class="sel-desc">${mod.desc}</p>
        <div class="meta">연령 ${mod.minAge}~${mod.maxAge}세 · 기본 ${mod.width}×${mod.depth}×${mod.height}mm</div>

        <div class="prop-row">
          <label>X(mm)<input type="number" data-prop="x" step="100" value="${Math.round(selected.x)}"/></label>
          <label>Y(mm)<input type="number" data-prop="y" step="100" value="${Math.round(selected.y)}"/></label>
        </div>
        <div class="prop-row">
          <label>가로(mm)<input type="number" data-prop="width" min="100" step="50" value="${selected.width}"/></label>
          <label>세로(mm)<input type="number" data-prop="depth" min="100" step="50" value="${selected.depth}"/></label>
        </div>
        <div class="prop-row">
          <label>회전
            <select data-prop="rotation">
              ${[0,90,180,270].map((r) => `<option value="${r}" ${selected.rotation===r?'selected':''}>${r}°</option>`).join('')}
            </select>
          </label>
          <label>색상<input type="color" data-prop="color" value="${selected.color}"/></label>
        </div>
        <div class="prop-row">
          <button class="btn-danger" data-action="remove">선택 삭제</button>
        </div>
      ` : `<p class="empty">캔버스에서 모듈을 선택하세요.</p>`}
    </div>
  `;

  // 부지 입력
  root.querySelectorAll('[data-site]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.site;
      let v = el.value;
      if (key !== 'name') v = Number(v);
      setSite({ [key]: v });
    });
  });

  // 속성 입력
  if (selected) {
    root.querySelectorAll('[data-prop]').forEach((el) => {
      el.addEventListener('change', () => {
        const key = el.dataset.prop;
        let v = el.value;
        if (['x','y','width','depth','rotation'].includes(key)) v = Number(v);
        updateInstance(selected.id, { [key]: v });
      });
    });
    const rm = root.querySelector('[data-action="remove"]');
    rm && rm.addEventListener('click', () => removeInstance(selected.id));
  }
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}

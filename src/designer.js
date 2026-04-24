// 디자이너 캔버스 — SVG 기반 상단(top-down) 뷰
// 좌표는 mm 단위. 화면은 CSS 픽셀에 맞춰 자동 스케일된다.

import { state, subscribe, addInstance, updateInstance, removeInstance, select, setView } from './state.js';
import { findModule, findCategory } from './modules.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

export function mountDesigner(root) {
  root.innerHTML = `
    <div class="canvas-toolbar">
      <div class="tool-group">
        <button data-action="rotate" title="선택 모듈 90° 회전 (R)">⟳ 회전</button>
        <button data-action="delete" title="선택 모듈 삭제 (Del)">🗑 삭제</button>
        <button data-action="duplicate" title="선택 모듈 복제 (Ctrl+D)">❏ 복제</button>
      </div>
      <div class="tool-group">
        <label><input type="checkbox" data-toggle="grid" checked /> 그리드</label>
        <label><input type="checkbox" data-toggle="ruler" checked /> 눈금자</label>
      </div>
      <div class="tool-group tool-zoom">
        <button data-action="zoom-out">−</button>
        <span data-role="zoom">100%</span>
        <button data-action="zoom-in">+</button>
        <button data-action="zoom-fit">맞춤</button>
      </div>
    </div>
    <div class="canvas-wrap">
      <svg class="design-canvas" xmlns="${SVG_NS}" tabindex="0"></svg>
      <div class="canvas-hint">좌측 라이브러리에서 모듈을 드래그하여 배치하세요</div>
    </div>
  `;

  const svg = root.querySelector('.design-canvas');
  const wrap = root.querySelector('.canvas-wrap');
  const zoomLabel = root.querySelector('[data-role="zoom"]');

  let scale = 0.08; // mm → px
  let pan = { x: 40, y: 40 };

  function applyZoomLabel() {
    zoomLabel.textContent = `${Math.round(scale * 1000)}%`;
  }

  function render() {
    const { site, items, view, selectedId } = state;
    const W = site.width * scale;
    const H = site.depth * scale;

    // SVG viewBox: 여백 포함
    const padX = pan.x, padY = pan.y;
    svg.setAttribute('viewBox', `0 0 ${W + padX * 2} ${H + padY * 2}`);
    svg.setAttribute('width', W + padX * 2);
    svg.setAttribute('height', H + padY * 2);

    let svgHTML = '';

    // 눈금자
    if (view.showRuler) {
      svgHTML += `<g class="ruler">`;
      for (let x = 0; x <= site.width; x += 1000) {
        const px = padX + x * scale;
        svgHTML += `<line x1="${px}" y1="${padY - 8}" x2="${px}" y2="${padY}" stroke="#94a3b8" stroke-width="1"/>`;
        svgHTML += `<text x="${px}" y="${padY - 12}" text-anchor="middle" font-size="10" fill="#64748b">${x / 1000}m</text>`;
      }
      for (let y = 0; y <= site.depth; y += 1000) {
        const py = padY + y * scale;
        svgHTML += `<line x1="${padX - 8}" y1="${py}" x2="${padX}" y2="${py}" stroke="#94a3b8" stroke-width="1"/>`;
        svgHTML += `<text x="${padX - 12}" y="${py + 3}" text-anchor="end" font-size="10" fill="#64748b">${y / 1000}m</text>`;
      }
      svgHTML += `</g>`;
    }

    // 사이트 경계
    svgHTML += `<rect class="site-bg" x="${padX}" y="${padY}" width="${W}" height="${H}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>`;

    // 그리드
    if (view.showGrid) {
      const g = view.grid; // mm
      const cols = Math.floor(site.width / g);
      const rows = Math.floor(site.depth / g);
      svgHTML += `<g class="grid" stroke="#e2e8f0" stroke-width="0.5">`;
      for (let i = 1; i < cols; i++) {
        const x = padX + i * g * scale;
        svgHTML += `<line x1="${x}" y1="${padY}" x2="${x}" y2="${padY + H}"/>`;
      }
      for (let i = 1; i < rows; i++) {
        const y = padY + i * g * scale;
        svgHTML += `<line x1="${padX}" y1="${y}" x2="${padX + W}" y2="${y}"/>`;
      }
      svgHTML += `</g>`;
    }

    // 모듈 인스턴스
    for (const it of items) {
      const mod = findModule(it.moduleId);
      if (!mod) continue;
      const cat = findCategory(mod.category);
      // 회전을 고려한 bbox
      const rot = it.rotation || 0;
      const w = (rot % 180 === 0 ? it.width : it.depth) * scale;
      const d = (rot % 180 === 0 ? it.depth : it.width) * scale;
      const cx = padX + it.x * scale;
      const cy = padY + it.y * scale;
      const sel = selectedId === it.id;

      svgHTML += `<g class="item ${sel ? 'selected' : ''}" data-id="${it.id}" transform="translate(${cx - w / 2} ${cy - d / 2})">`;
      svgHTML += `<rect class="item-rect" width="${w}" height="${d}" rx="4" fill="${it.color}" fill-opacity="0.82" stroke="${sel ? '#0f172a' : cat.color}" stroke-width="${sel ? 2.5 : 1.5}"/>`;
      // 아이콘 (중앙)
      const iconSize = Math.min(w, d) * 0.6;
      if (iconSize >= 14) {
        svgHTML += `<g transform="translate(${(w - iconSize) / 2} ${(d - iconSize) / 2}) scale(${iconSize / 100})" style="color:#fff; pointer-events:none">${mod.icon.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`;
      }
      // 라벨
      if (w > 60 && d > 24) {
        svgHTML += `<text x="${w / 2}" y="${d - 4}" text-anchor="middle" font-size="10" fill="#0f172a" style="pointer-events:none">${mod.name}</text>`;
      }
      // 전면 마커 (회전 방향 표시)
      svgHTML += `<path d="M ${w / 2 - 4} 3 L ${w / 2 + 4} 3 L ${w / 2} 8 Z" fill="#0f172a" opacity="0.65" style="pointer-events:none"/>`;
      svgHTML += `</g>`;
    }

    svg.innerHTML = svgHTML;
    applyZoomLabel();

    root.querySelector('.canvas-hint').style.display = items.length ? 'none' : 'block';
  }

  // ── 인터랙션 ───────────────────────────────────────────
  // 배경 클릭 시 선택 해제
  svg.addEventListener('mousedown', (e) => {
    const g = e.target.closest('g.item');
    if (!g) {
      select(null);
      return;
    }
    const id = g.dataset.id;
    select(id);
    startDrag(id, e);
  });

  function startDrag(id, startEvt) {
    const it = state.items.find((i) => i.id === id);
    if (!it) return;
    const origin = { x: startEvt.clientX, y: startEvt.clientY };
    const start = { x: it.x, y: it.y };
    const onMove = (ev) => {
      const dx = (ev.clientX - origin.x) / scale;
      const dy = (ev.clientY - origin.y) / scale;
      // 그리드 스냅 (Shift 누르면 해제)
      let nx = start.x + dx, ny = start.y + dy;
      if (!ev.shiftKey && state.view.showGrid) {
        const g = state.view.grid;
        nx = Math.round(nx / g) * g;
        ny = Math.round(ny / g) * g;
      }
      // 사이트 바운더리 내로 클램프
      const rot = it.rotation || 0;
      const w = rot % 180 === 0 ? it.width : it.depth;
      const d = rot % 180 === 0 ? it.depth : it.width;
      nx = Math.max(w / 2, Math.min(state.site.width - w / 2, nx));
      ny = Math.max(d / 2, Math.min(state.site.depth - d / 2, ny));
      updateInstance(id, { x: nx, y: ny });
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  // 드롭 대상
  wrap.addEventListener('dragover', (e) => {
    if (e.dataTransfer.types.includes('application/x-playground-module')) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    }
  });
  wrap.addEventListener('drop', (e) => {
    const moduleId = e.dataTransfer.getData('application/x-playground-module');
    if (!moduleId) return;
    e.preventDefault();
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const ratio = vb.width / rect.width;
    const localX = (e.clientX - rect.left) * ratio - pan.x;
    const localY = (e.clientY - rect.top) * ratio - pan.y;
    let mmX = localX / scale;
    let mmY = localY / scale;
    // 스냅
    if (state.view.showGrid) {
      const g = state.view.grid;
      mmX = Math.round(mmX / g) * g;
      mmY = Math.round(mmY / g) * g;
    }
    addInstance(moduleId, mmX, mmY);
  });

  // 툴바
  root.querySelector('.canvas-toolbar').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    handleAction(btn.dataset.action);
  });
  root.querySelectorAll('[data-toggle]').forEach((el) => {
    el.addEventListener('change', () => {
      const key = el.dataset.toggle;
      const v = el.checked;
      if (key === 'grid') setView({ showGrid: v });
      if (key === 'ruler') setView({ showRuler: v });
    });
  });

  function handleAction(action) {
    const id = state.selectedId;
    switch (action) {
      case 'rotate':
        if (!id) return;
        const it = state.items.find((i) => i.id === id);
        if (it) updateInstance(id, { rotation: ((it.rotation || 0) + 90) % 360 });
        break;
      case 'delete':
        if (!id) return;
        removeInstance(id);
        break;
      case 'duplicate':
        if (!id) return;
        const src = state.items.find((i) => i.id === id);
        if (src) {
          const n = addInstance(src.moduleId, src.x + 500, src.y + 500);
          if (n) updateInstance(n.id, { rotation: src.rotation, color: src.color });
        }
        break;
      case 'zoom-in':  scale = Math.min(0.4, scale * 1.25); render(); break;
      case 'zoom-out': scale = Math.max(0.02, scale / 1.25); render(); break;
      case 'zoom-fit':
        const rect = wrap.getBoundingClientRect();
        const sx = (rect.width - 120) / state.site.width;
        const sy = (rect.height - 120) / state.site.depth;
        scale = Math.max(0.02, Math.min(sx, sy));
        render();
        break;
    }
  }

  // 키보드 단축키 (입력 포커스 시에는 무시)
  window.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    onKey(e);
  });
  function onKey(e) {
    const id = state.selectedId;
    if (e.key === 'r' || e.key === 'R') { if (id) handleAction('rotate'); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { if (id) handleAction('delete'); }
    else if ((e.key === 'd' || e.key === 'D') && (e.ctrlKey || e.metaKey)) {
      if (id) { e.preventDefault(); handleAction('duplicate'); }
    } else if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) {
      if (!id) return;
      const it = state.items.find((i) => i.id === id); if (!it) return;
      const step = e.shiftKey ? 50 : state.view.grid;
      const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
      const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
      updateInstance(id, { x: it.x + dx, y: it.y + dy });
      e.preventDefault();
    }
  }

  subscribe(render);
  render();
  // 초기 맞춤
  setTimeout(() => handleAction('zoom-fit'), 0);
}

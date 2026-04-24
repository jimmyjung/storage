// 디자인 상태 저장소 (경량 pub/sub)
// 단일 소스 오브 트루스: 현재 디자인과 선택 상태.

import { findModule } from './modules.js';

const listeners = new Set();

export const state = {
  // 캔버스 치수 (mm) — 기본 10m × 8m
  site: { width: 10000, depth: 8000, name: '새 디자인' },
  // 배치된 인스턴스
  items: [],
  selectedId: null,
  // 보기 옵션
  view: { grid: 500, showGrid: true, showRuler: true },
  _seq: 1,
};

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  listeners.forEach((fn) => fn(state));
}

export function addInstance(moduleId, x, y) {
  const mod = findModule(moduleId);
  if (!mod) return null;
  const inst = {
    id: `i${state._seq++}`,
    moduleId,
    x, y,
    rotation: 0,              // 0/90/180/270
    width: mod.width,
    depth: mod.depth,
    color: mod.color,
    label: mod.name,
  };
  state.items.push(inst);
  state.selectedId = inst.id;
  emit();
  return inst;
}

export function updateInstance(id, patch) {
  const it = state.items.find((i) => i.id === id);
  if (!it) return;
  Object.assign(it, patch);
  emit();
}

export function removeInstance(id) {
  state.items = state.items.filter((i) => i.id !== id);
  if (state.selectedId === id) state.selectedId = null;
  emit();
}

export function select(id) {
  state.selectedId = id;
  emit();
}

export function setSite(patch) {
  Object.assign(state.site, patch);
  emit();
}

export function setView(patch) {
  Object.assign(state.view, patch);
  emit();
}

export function reset() {
  state.items = [];
  state.selectedId = null;
  state._seq = 1;
  emit();
}

export function loadDesign(data) {
  if (!data || typeof data !== 'object') return;
  state.site = { ...state.site, ...(data.site || {}) };
  state.items = Array.isArray(data.items) ? data.items.map((i) => ({ ...i })) : [];
  state._seq = (state.items.reduce((m, i) => Math.max(m, Number(String(i.id).slice(1)) || 0), 0)) + 1;
  state.selectedId = null;
  emit();
}

export function exportDesign() {
  return {
    version: 1,
    site: { ...state.site },
    items: state.items.map((i) => ({ ...i })),
  };
}

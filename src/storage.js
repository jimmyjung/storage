// 저장/불러오기/내보내기/자동 저장
import { state, exportDesign, loadDesign, reset, subscribe } from './state.js';

const KEY = 'playground-designer:autosave';

export function installAutosave() {
  // 간단한 디바운스 자동 저장
  let t = null;
  subscribe(() => {
    clearTimeout(t);
    t = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(exportDesign())); } catch {}
    }, 500);
  });
}

export function tryRestore() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    loadDesign(data);
    return true;
  } catch { return false; }
}

export function saveAs() {
  const data = exportDesign();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (data.site.name || 'design').replace(/[^\w가-힣-]+/g, '_');
  a.href = url;
  a.download = `${safeName}.playground.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function openFile() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json,.json';
  input.addEventListener('change', async () => {
    const f = input.files && input.files[0];
    if (!f) return;
    try {
      const text = await f.text();
      loadDesign(JSON.parse(text));
    } catch (err) {
      alert('파일을 읽지 못했습니다: ' + err.message);
    }
  });
  input.click();
}

export function newDesign() {
  if (!confirm('현재 디자인을 비우고 새로 시작할까요?')) return;
  reset();
}

// 캔버스의 SVG를 그대로 PNG로 저장
export function exportPNG() {
  const svg = document.querySelector('.design-canvas');
  if (!svg) return;
  const serializer = new XMLSerializer();
  const src = serializer.serializeToString(svg);
  const blob = new Blob([src], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = svg.clientWidth * 2;
    canvas.height = svg.clientHeight * 2;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    canvas.toBlob((b) => {
      const dl = URL.createObjectURL(b);
      const a = document.createElement('a');
      a.href = dl; a.download = `${state.site.name || 'design'}.png`; a.click();
      setTimeout(() => URL.revokeObjectURL(dl), 0);
    });
  };
  img.src = url;
}

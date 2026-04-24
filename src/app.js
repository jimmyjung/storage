// 앱 진입점 — 사이드바/캔버스/속성 패널을 마운트하고 상단 메뉴를 처리
import { mountLibrary } from './library.js';
import { mountDesigner } from './designer.js';
import { mountProperties } from './properties.js';
import { installAutosave, tryRestore, saveAs, openFile, newDesign, exportPNG } from './storage.js';

window.addEventListener('DOMContentLoaded', () => {
  mountLibrary(document.getElementById('library'));
  mountDesigner(document.getElementById('designer'));
  mountProperties(document.getElementById('properties'));

  // 자동 저장 복구
  tryRestore();
  installAutosave();

  // 상단 메뉴
  document.querySelector('.topbar').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-menu]');
    if (!btn) return;
    switch (btn.dataset.menu) {
      case 'new':      newDesign(); break;
      case 'open':     openFile(); break;
      case 'save':     saveAs(); break;
      case 'png':      exportPNG(); break;
    }
  });
});

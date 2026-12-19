import { TerraThreeEngine } from './three-engine.js';

try {
  const canvas = document.querySelector('#view');
  if (!canvas) throw new Error('3D canvas bulunamadı');
  new TerraThreeEngine(canvas);
  const status = document.querySelector('#status');
  if (status) status.textContent += ' · Three.js PBR/ACES/WebGL katmanı aktif';
  window.__terraThreeAvailable = true;
} catch (error) {
  console.error('Three.js başlatılamadı; mevcut WebGL/CPU uyumluluk motoru devam ediyor', error);
  document.querySelector('#terra-three-view')?.remove();
  document.querySelector('#archviz-loading')?.remove();
  const canvas = document.querySelector('#view');
  if (canvas) canvas.style.display = 'block';
  window.__terraThreeAvailable = false;
  const status = document.querySelector('#status');
  if (status) status.textContent += ' · Three.js başlamadı: yerel uyumluluk motoru aktif';
}

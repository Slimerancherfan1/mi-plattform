import * as THREE from 'three';

const texCache = new Map<string, THREE.CanvasTexture>();

export function getSignTexture(
  line1: string,
  line2: string,
  bgColor = 'rgba(15,23,42,0.88)',
  borderColor = '#fbbf24'
): THREE.CanvasTexture {
  const key = `sign:${line1}|${line2}|${bgColor}|${borderColor}`;
  const cached = texCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 148;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(8, 8, 496, 132, 26);
  } else {
    ctx.rect(8, 8, 496, 132);
  }
  ctx.fill();
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 32px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(line1, 256, 66);

  ctx.fillStyle = '#fde047';
  ctx.font = '800 26px Inter, system-ui, sans-serif';
  ctx.fillText(line2, 256, 114);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

export function getFaceTexture(skinHex: string): THREE.CanvasTexture {
  const key = `face:${skinHex}`;
  const cached = texCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = skinHex || '#f5cba7';
  ctx.fillRect(0, 0, 128, 128);

  // Rosy cheeks
  ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
  ctx.beginPath();
  ctx.arc(30, 74, 10, 0, Math.PI * 2);
  ctx.arc(98, 74, 10, 0, Math.PI * 2);
  ctx.fill();

  // Friendly eyes
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(42, 52, 8.5, 0, Math.PI * 2);
  ctx.arc(86, 52, 8.5, 0, Math.PI * 2);
  ctx.fill();

  // Eye shine
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(45, 49, 3.0, 0, Math.PI * 2);
  ctx.arc(89, 49, 3.0, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(64, 68, 22, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

export function getProceduralTexture(
  type: 'grass' | 'wood' | 'stone' | 'wall',
  repeatX = 3,
  repeatY = 3
): THREE.CanvasTexture {
  const key = `proc:${type}:${repeatX}x${repeatY}`;
  const cached = texCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  if (type === 'grass') {
    const g = ctx.createLinearGradient(0, 0, 256, 256);
    g.addColorStop(0, '#4ade80');
    g.addColorStop(1, '#22c55e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 650; i++) {
      ctx.fillStyle =
        i % 4 === 0
          ? 'rgba(22,163,74,0.42)'
          : i % 4 === 1
            ? 'rgba(134,239,172,0.48)'
            : i % 4 === 2
              ? 'rgba(21,128,61,0.28)'
              : 'rgba(254,240,138,0.16)';
      ctx.fillRect(
        ((i * 73) % 256),
        ((i * 137) % 256),
        4 + (i % 7),
        2 + (i % 5)
      );
    }
  } else if (type === 'wood') {
    ctx.fillStyle = '#92400e';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 28) {
      ctx.fillStyle = (y / 28) % 2 === 0 ? '#d97706' : '#b45309';
      ctx.fillRect(0, y + 2, 256, 24);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(0, y + 4, 256, 4);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(0, y, 256, 2.5);
    }
  } else if (type === 'stone') {
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
      for (let x = 0; x < 256; x += 32) {
        const off = ((y / 32) % 2) * 16;
        ctx.fillStyle = ((x + y) / 32) % 2 === 0 ? '#f1f5f9' : '#e2e8f0';
        ctx.fillRect(((x + off) % 256) + 2, y + 2, 28, 28);
      }
    }
  } else {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 24) {
      ctx.fillStyle = 'rgba(15,23,42,0.07)';
      ctx.fillRect(0, y, 256, 2);
      for (let x = ((y / 24) % 2) * 24; x < 256; x += 48) {
        ctx.fillRect(x, y, 2, 24);
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

export function getSkyGradientTexture(): THREE.CanvasTexture {
  const key = 'sky:gradient';
  const cached = texCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0369a1');
  grad.addColorStop(0.42, '#38bdf8');
  grad.addColorStop(0.76, '#e0f2fe');
  grad.addColorStop(1, '#fef3c7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

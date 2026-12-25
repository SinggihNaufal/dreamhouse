import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

function configureTexture(canvas: HTMLCanvasElement, repeatX: number, repeatY: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createTileTexture(
  baseHex: string,
  lineHex: string,
  gridCount = 4,
  repeat = 3
): THREE.CanvasTexture {
  const key = `tile-${baseHex}-${lineHex}-${gridCount}-${repeat}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(160,160,160,0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    let x = (i * 73) % 512;
    let y = (i * 139) % 512;
    ctx.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += Math.sin(i + s * 1.7) * 95;
      y += Math.cos(i * 0.8 + s * 2.1) * 95;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const step = 512 / gridCount;
  ctx.strokeStyle = lineHex;
  ctx.lineWidth = 2;
  for (let i = 0; i <= gridCount; i++) {
    ctx.beginPath();
    ctx.moveTo(i * step, 0);
    ctx.lineTo(i * step, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * step);
    ctx.lineTo(512, i * step);
    ctx.stroke();
  }

  const tex = configureTexture(c, repeat, repeat);
  textureCache.set(key, tex);
  return tex;
}

export function createWoodTexture(baseHex = '#a97042', darkHex = '#6b4423', repeat = 2): THREE.CanvasTexture {
  const key = `wood-${baseHex}-${darkHex}-${repeat}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 130; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.065)' : 'rgba(255,255,255,0.045)';
    const y = (i * 37) % 512;
    const h = 2 + (i % 5);
    ctx.fillRect(0, y, 512, h);
  }

  ctx.strokeStyle = darkHex;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const tex = configureTexture(c, repeat, repeat);
  textureCache.set(key, tex);
  return tex;
}

export function createPlasterTexture(baseHex = '#ffffff', repeat = 4): THREE.CanvasTexture {
  const key = `plaster-${baseHex}-${repeat}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 3200; i++) {
    const v = rand() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},0.035)`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }

  const tex = configureTexture(c, repeat, repeat);
  textureCache.set(key, tex);
  return tex;
}

export function createTerrazzoTexture(repeat = 2): THREE.CanvasTexture {
  const key = `terrazzo-${repeat}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(0, 0, 512, 512);

  const chips = ['#94a3b8', '#64748b', '#cbd5e1', '#d6d3d1', '#b45309', '#475569'];
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 650; i++) {
    ctx.fillStyle = chips[Math.floor(rand() * chips.length)];
    ctx.beginPath();
    ctx.arc(rand() * 512, rand() * 512, 2 + rand() * 5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = configureTexture(c, repeat, repeat);
  textureCache.set(key, tex);
  return tex;
}

export function createRosterTexture(repeatX = 8, repeatY = 4): THREE.CanvasTexture {
  const key = `roster-${repeatX}-${repeatY}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#d6d8dc';
  ctx.fillRect(0, 0, 256, 256);

  ctx.globalCompositeOperation = 'destination-out';
  const cells = 2;
  const size = 256 / cells;
  for (let r = 0; r < cells; r++) {
    for (let col = 0; col < cells; col++) {
      ctx.beginPath();
      ctx.roundRect(col * size + 18, r * size + 18, size - 36, size - 36, 12);
      ctx.fill();
    }
  }

  const tex = configureTexture(c, repeatX, repeatY);
  textureCache.set(key, tex);
  return tex;
}

export function createFabricTexture(baseHex = '#ece8df', repeat = 4): THREE.CanvasTexture {
  const key = `fabric-${baseHex}-${repeat}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(0,0,0,0.045)';
  for (let y = 0; y < 256; y += 4) ctx.fillRect(0, y, 256, 1);
  for (let x = 0; x < 256; x += 4) ctx.fillRect(x, 0, 1, 256);

  const tex = configureTexture(c, repeat, repeat);
  textureCache.set(key, tex);
  return tex;
}

export function createMirrorTexture(): THREE.CanvasTexture {
  const key = 'mirror-silver-sheen';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#e8f3fc');
  grad.addColorStop(0.5, '#d5e4f0');
  grad.addColorStop(1, '#c3d3e2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle diagonal white reflection sheen bands
  ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
  ctx.beginPath();
  ctx.moveTo(40, 0);
  ctx.lineTo(105, 0);
  ctx.lineTo(0, 145);
  ctx.lineTo(0, 75);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.beginPath();
  ctx.moveTo(155, 0);
  ctx.lineTo(185, 0);
  ctx.lineTo(35, 256);
  ctx.lineTo(5, 256);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

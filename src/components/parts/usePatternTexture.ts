import { useMemo } from 'react';
import * as THREE from 'three';
import type { PatternType } from '../../types/sneaker';

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

function darken(hex: string, amount: number) {
  const { r, g, b } = hexToRgb(hex);
  const d = (v: number) => Math.max(0, Math.floor(v * (1 - amount)));
  return `rgb(${d(r)},${d(g)},${d(b)})`;
}

function buildTexture(pattern: PatternType, color: string): THREE.CanvasTexture | null {
  if (pattern === 'solid') return null;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  if (pattern === 'gradient') {
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, color);
    grad.addColorStop(1, darken(color, 0.5));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  if (pattern === 'camo') {
    ctx.fillStyle = darken(color, 0.1);
    ctx.fillRect(0, 0, size, size);
    const blobs = [
      { x: 30, y: 40, rx: 40, ry: 25 },
      { x: 120, y: 80, rx: 55, ry: 30 },
      { x: 200, y: 30, rx: 35, ry: 20 },
      { x: 80, y: 160, rx: 45, ry: 28 },
      { x: 190, y: 150, rx: 50, ry: 35 },
      { x: 50, y: 220, rx: 38, ry: 22 },
      { x: 160, y: 210, rx: 42, ry: 26 },
    ];
    blobs.forEach((b, i) => {
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, b.rx, b.ry, (i * 0.7) % Math.PI, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? darken(color, 0.35) : darken(color, 0.55);
      ctx.fill();
    });
  }

  if (pattern === 'snakeskin') {
    ctx.fillStyle = darken(color, 0.15);
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = darken(color, 0.45);
    ctx.lineWidth = 1.5;
    const cellW = 20;
    const cellH = 14;
    for (let row = 0; row < size / cellH + 1; row++) {
      for (let col = 0; col < size / cellW + 1; col++) {
        const ox = (row % 2) * (cellW / 2);
        const x = col * cellW + ox;
        const y = row * cellH;
        ctx.beginPath();
        ctx.ellipse(x, y + cellH / 2, cellW / 2 - 1, cellH / 2 - 1, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  if (pattern === 'denim') {
    ctx.fillStyle = darken(color, 0.05);
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = darken(color, 0.25);
    ctx.lineWidth = 1;
    for (let i = 0; i < size; i += 4) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
    }
    ctx.strokeStyle = darken(color, 0.15);
    ctx.lineWidth = 0.5;
    for (let i = 0; i < size; i += 8) {
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
    }
  }

  if (pattern === 'carbon') {
    ctx.fillStyle = darken(color, 0.05);
    ctx.fillRect(0, 0, size, size);
    const cw = 16;
    const ch = 8;
    for (let row = 0; row < size / ch + 1; row++) {
      for (let col = 0; col < size / cw + 1; col++) {
        const ox = (row % 2) * (cw / 2);
        const x = col * cw + ox;
        const y = row * ch;
        const grad = ctx.createLinearGradient(x, y, x + cw / 2, y + ch);
        grad.addColorStop(0, darken(color, 0.0));
        grad.addColorStop(1, darken(color, 0.5));
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, cw / 2 - 1, ch - 1);
        const grad2 = ctx.createLinearGradient(x + cw / 2, y, x + cw, y + ch);
        grad2.addColorStop(0, darken(color, 0.5));
        grad2.addColorStop(1, darken(color, 0.0));
        ctx.fillStyle = grad2;
        ctx.fillRect(x + cw / 2, y, cw / 2 - 1, ch - 1);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function usePatternTexture(pattern: PatternType, color: string) {
  return useMemo(() => buildTexture(pattern, color), [pattern, color]);
}

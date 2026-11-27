/**
 * 自定义背景图库引擎（IndexedDB 持久化 + Canvas 压缩 + 自动吸取边缘色与日/夜间双套协调配色）
 * 任何从手机相册导入的图片都会自动获得与内置小猫一致的无缝边缘扩图和协调 UI 配色。
 */

const DB_NAME = 'tyut_schedule_gallery_db';
const DB_VERSION = 1;
const STORE_NAME = 'custom_images';

function openGalleryDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadCustomThemes() {
  try {
    const db = await openGalleryDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const items = (req.result || []).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveCustomTheme(theme) {
  const db = await openGalleryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(theme);
    tx.oncomplete = () => resolve(theme);
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteCustomTheme(id) {
  const db = await openGalleryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// ============================================================================
// 颜色转换 & 图片色彩分析（边缘色吸取 + 日/夜间双套协调配色）
// ============================================================================

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function rgbToHex(r, g, b) {
  const toHex = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h, s, l };
}

function hslToRgb(h, s, l) {
  h = ((h % 1) + 1) % 1;
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
  ];
}

function hslToHex(h, s, l) {
  const [r, g, b] = hslToRgb(h, s, l);
  return rgbToHex(r, g, b);
}

function hslToRgba(h, s, l, a) {
  const [r, g, b] = hslToRgb(h, s, l);
  return `rgba(${r}, ${g}, ${b}, ${a.toFixed(2)})`;
}

function scaleRgbToHex(rgb, factor) {
  return rgbToHex(rgb[0] * factor, rgb[1] * factor, rgb[2] * factor);
}

function averageStrip(data, width, height, yStart, yEnd) {
  let r = 0;
  let g = 0;
  let b = 0;
  let count = 0;
  const ys = clamp(Math.floor(yStart), 0, height - 1);
  const ye = clamp(Math.ceil(yEnd), ys + 1, height);
  for (let y = ys; y < ye; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      r += data[idx];
      g += data[idx + 1];
      b += data[idx + 2];
      count++;
    }
  }
  return count ? [r / count, g / count, b / count] : [235, 230, 226];
}

function extractThemeFromCanvas(img) {
  // 用 72x72 小画布做色彩统计
  const sampleW = 72;
  const sampleH = 72;
  const canvas = document.createElement('canvas');
  canvas.width = sampleW;
  canvas.height = sampleH;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, sampleW, sampleH);
  const { data } = ctx.getImageData(0, 0, sampleW, sampleH);

  const stripH = Math.max(4, Math.round(sampleH * 0.08));
  const topRgb = averageStrip(data, sampleW, sampleH, 0, stripH);
  const botRgb = averageStrip(data, sampleW, sampleH, sampleH - stripH, sampleH);
  const midRgb = [
    (topRgb[0] + botRgb[0]) / 2,
    (topRgb[1] + botRgb[1]) / 2,
    (topRgb[2] + botRgb[2]) / 2
  ];

  // 按色相分桶统计主色调与强调色
  const buckets = new Map();
  let totalPx = 0;
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const { h, s, l } = rgbToHsl(r, g, b);
    const key = `${Math.floor(h * 12)}-${Math.floor(s * 3)}-${Math.floor(l * 4)}`;
    let entry = buckets.get(key);
    if (!entry) {
      entry = { r: 0, g: 0, b: 0, count: 0 };
      buckets.set(key, entry);
    }
    entry.r += r;
    entry.g += g;
    entry.b += b;
    entry.count++;
    totalPx++;
  }

  const swatches = [...buckets.values()].map((e) => {
    const avgR = e.r / e.count;
    const avgG = e.g / e.count;
    const avgB = e.b / e.count;
    const hsl = rgbToHsl(avgR, avgG, avgB);
    return { ...hsl, count: e.count };
  });

  swatches.sort((a, b) => b.count - a.count);
  const topCount = swatches[0]?.count || 1;

  const dom = swatches.reduce((best, cur) => {
    const score = cur.count * (cur.l > 0.18 && cur.l < 0.85 ? 1.4 : 0.35);
    const bestScore = best.count * (best.l > 0.18 && best.l < 0.85 ? 1.4 : 0.35);
    return score > bestScore ? cur : best;
  }, swatches[0]);

  const major = swatches.filter((x) => x.count / totalPx >= 0.04);
  const accentPool = major.length ? major : swatches;
  const accentCand = accentPool.reduce((best, cur) => {
    const scoreOf = (x) =>
      Math.pow(x.s, 1.1) *
      (0.45 + 0.55 * (x.count / topCount)) *
      (x.l > 0.16 && x.l < 0.84 ? 1.0 : 0.35);
    return scoreOf(cur) > scoreOf(best) ? cur : best;
  }, accentPool[0]);

  const baseH = dom.h;
  const accentH = accentCand.s > 0.10 ? accentCand.h : baseH;
  const accentS = clamp(accentCand.s > 0.12 ? accentCand.s * 0.95 : 0.36, 0.32, 0.54);
  const accentLLight = accentH >= 0.11 && accentH <= 0.48 ? 0.39 : 0.45;
  const accentLDark = accentH >= 0.11 && accentH <= 0.48 ? 0.64 : 0.68;
  const tintS = clamp((dom.s + accentCand.s) * 0.52, 0.16, 0.34);

  const hueOffsets = [0.0, 0.07, -0.07, 0.15, -0.15, 0.25, -0.24];
  const lightCourses = [];
  const darkCourses = [];
  hueOffsets.forEach((off, i) => {
    const ch = (accentH + off + 1) % 1;
    const cs = clamp(accentS - 0.02 + (i % 2) * 0.05, 0.28, 0.48);
    const [lr, lg, lb] = hslToRgb(ch, cs, 0.92);
    lightCourses.push({
      rgb: `${lr}, ${lg}, ${lb}`,
      fg: hslToHex(ch, Math.min(0.58, cs + 0.14), 0.20),
      border: hslToRgba(ch, cs, 0.66, 0.72)
    });
    const [dr, dg, db] = hslToRgb(ch, Math.min(0.42, cs), 0.22);
    darkCourses.push({
      rgb: `${dr}, ${dg}, ${db}`,
      fg: hslToHex(ch, Math.min(0.45, cs), 0.92),
      border: hslToRgba(ch, cs, 0.56, 0.50)
    });
  });

  const [lsr, lsg, lsb] = hslToRgb(baseH, tintS, 0.98);
  const [dsr, dsg, dsb] = hslToRgb(baseH, Math.min(0.24, tintS), 0.12);

  return {
    light: {
      tokens: {
        '--cat-edge-top': rgbToHex(...topRgb),
        '--cat-edge-mid': rgbToHex(...midRgb),
        '--cat-edge-bottom': rgbToHex(...botRgb),
        '--bg-page': rgbToHex(...midRgb),
        '--surface-rgb': `${lsr}, ${lsg}, ${lsb}`,
        '--bg-surface': hslToRgba(baseH, tintS, 0.97, 0.72),
        '--bg-surface-strong': hslToRgba(baseH, tintS, 0.98, 0.84),
        '--bg-subtle': hslToRgba(accentH, tintS, 0.92, 0.78),
        '--bg-elevated': hslToRgba(baseH, tintS, 0.98, 0.95),
        '--text-primary': hslToHex(baseH, Math.min(0.22, tintS), 0.13),
        '--text-secondary': hslToHex(baseH, Math.min(0.18, tintS), 0.30),
        '--text-muted': hslToHex(baseH, Math.min(0.14, tintS), 0.42),
        '--text-on-accent': '#ffffff',
        '--border-light': hslToRgba(accentH, accentS * 0.65, 0.72, 0.52),
        '--border-grid': hslToRgba(baseH, tintS, 0.62, 0.26),
        '--accent': hslToHex(accentH, accentS, accentLLight),
        '--accent-soft': hslToRgba(accentH, accentS, 0.88, 0.85),
        '--today-highlight': hslToRgba(accentH, accentS, 0.56, 0.16),
        '--course-inactive-rgb': '236, 234, 232',
        '--course-inactive-fg': hslToHex(baseH, tintS * 0.4, 0.38),
        '--course-inactive-border': hslToRgba(baseH, tintS * 0.4, 0.72, 0.50),
        '--theme-meta': rgbToHex(...topRgb)
      },
      courses: lightCourses
    },
    dark: {
      tokens: {
        '--cat-edge-top': scaleRgbToHex(topRgb, 0.78),
        '--cat-edge-mid': scaleRgbToHex(midRgb, 0.78),
        '--cat-edge-bottom': scaleRgbToHex(botRgb, 0.78),
        '--bg-page': scaleRgbToHex(midRgb, 0.78),
        '--surface-rgb': `${dsr}, ${dsg}, ${dsb}`,
        '--bg-surface': hslToRgba(baseH, Math.min(0.24, tintS), 0.13, 0.74),
        '--bg-surface-strong': hslToRgba(baseH, Math.min(0.24, tintS), 0.12, 0.86),
        '--bg-subtle': hslToRgba(accentH, Math.min(0.26, tintS), 0.20, 0.80),
        '--bg-elevated': hslToRgba(baseH, Math.min(0.22, tintS), 0.14, 0.96),
        '--text-primary': hslToHex(baseH, 0.12, 0.94),
        '--text-secondary': hslToHex(baseH, 0.10, 0.76),
        '--text-muted': hslToHex(baseH, 0.08, 0.64),
        '--text-on-accent': '#111318',
        '--border-light': hslToRgba(accentH, accentS * 0.55, 0.48, 0.36),
        '--border-grid': hslToRgba(baseH, 0.12, 0.80, 0.16),
        '--accent': hslToHex(accentH, Math.min(0.58, accentS + 0.06), accentLDark),
        '--accent-soft': hslToRgba(accentH, accentS, 0.28, 0.78),
        '--today-highlight': hslToRgba(accentH, accentS, 0.62, 0.20),
        '--course-inactive-rgb': '38, 40, 46',
        '--course-inactive-fg': hslToHex(baseH, 0.08, 0.72),
        '--course-inactive-border': hslToRgba(baseH, 0.12, 0.58, 0.35),
        '--theme-meta': hslToHex(baseH, Math.min(0.24, tintS), 0.12)
      },
      courses: darkCourses
    }
  };
}

function loadFileAsImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

/**
 * 将用户上传的文件压缩为合适尺寸的静态 JPEG（GIF 自动截取首帧）并提取协调配色
 */
export async function processUploadedImage(file, indexHint = 1) {
  const img = await loadFileAsImage(file);
  const maxW = 1200;
  const maxH = 1600;
  let w = img.naturalWidth || img.width;
  let h = img.naturalHeight || img.height;
  const ratio = Math.min(1, maxW / w, maxH / h);
  w = Math.max(1, Math.round(w * ratio));
  h = Math.max(1, Math.round(h * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
  const palette = extractThemeFromCanvas(img);

  const cleanName = (file.name || '').replace(/\.[^.]+$/, '').slice(0, 14) || `自定义 #${indexHint}`;
  const theme = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    image: dataUrl,
    isCustom: true,
    createdAt: Date.now(),
    light: palette.light,
    dark: palette.dark
  };

  await saveCustomTheme(theme);
  return theme;
}

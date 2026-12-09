/**
 * Carte du code à enregistrer (ui/RecoveryCard.tsx, « Enregistrer la carte du code »), reprise de Gemmora Blast : la carte entière, comme sur le
 * papier, au choix du joueur :
 * - en image (PNG), à ranger dans ses photos ;
 * - en PDF, à ranger dans ses fichiers : le dessin de la carte y est une image (il garde ainsi toutes les langues, arabe, chinois
 *   ou hindi compris), et le code est écrit par-dessus en vrai texte, pour pouvoir le sélectionner et le copier.
 * Tout se fait sur l'appareil : rien ne part sur un serveur.
 */
import { formatCode } from './cloud';
import { isIOS } from './platform';

const t = (text: string) => text;

/** Taille du dessin, en pixels de la carte (portrait). */
const W = 1080;
const H = 1350;
/** Le dessin est fait deux fois plus fin, pour rester net à l'impression. */
const SHARP = 2;
/** Taille de la page du PDF, en points (15,2 × 19 cm). */
const PAGE_W = 432;
const PAGE_H = 540;
const TO_PT = PAGE_W / W;

const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
/** Brun du texte sur parchemin (--brun dans index.css). */
const PLUM = '#3b2508';
/** Le code dans l'image : Courier gras d'abord, comme dans le PDF. */
const MONO = '"Courier New", Courier, ui-monospace, Menlo, monospace';
const PLUM_RGB = [0x3b, 0x25, 0x08];
/** Corps du code, en pixels de la carte : sur une ligne en Courier gras (0,6 em par caractère), dans son cadre. */
const CODE_PX = 64;
/** Courier : chaque caractère fait 0,6 em. */
const COURIER_EM = 0.6;

export interface CardText {
  title: string;
  steps: string[];
  warn: string;
  date: string;
}

/** Ce que le PDF écrit en texte par-dessus le dessin : le code, centré, à cette hauteur (ligne de base, en pixels de la carte). */
export interface CodeLine {
  text: string;
  baseline: number;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Coupe un texte en mots, aux espaces ordinaires seulement : les espaces insécables (« Réglages », code :) restent dans le mot
 * (`\s` les comprendrait). Une langue sans espaces se coupe au caractère.
 */
export function splitWords(text: string): string[] {
  return /[ \t\n]/.test(text) ? text.split(/(?<=[ \t\n])/) : [...text];
}

/** Coupe un texte en lignes qui tiennent dans `max` (voir splitWords). */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = splitWords(text);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line + word;
    if (line && ctx.measureText(candidate.trimEnd()).width > max) {
      lines.push(line.trimEnd());
      line = word.trimStart();
    } else {
      line = candidate;
    }
  }
  if (line.trim()) lines.push(line.trimEnd());
  return lines;
}

/** Dessine la carte. Sans `withCode`, le cadre du code reste vide (le PDF l'écrit en texte) : `line` dit où le poser. */
export async function drawCard(code: string, text: CardText, withCode: boolean): Promise<{ canvas: HTMLCanvasElement; line: CodeLine }> {
  const canvas = document.createElement('canvas');
  canvas.width = W * SHARP;
  canvas.height = H * SHARP;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(SHARP, SHARP);
  ctx.direction = document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
  try {
    await document.fonts.load(`700 60px ${FONT}`);
  } catch {
    /* police système */
  }
  const logo = await loadImage('/pwa-192.png');

  // Fond vert sapin, puis la carte parchemin au trait pointillé couleur bois, comme à l'écran.
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#2c5240');
  bg.addColorStop(1, '#13231a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const pad = 60;
  const cardW = W - pad * 2;
  const cardH = H - pad * 2;
  roundRect(ctx, pad, pad, cardW, cardH, 48);
  ctx.fillStyle = '#fbeac0';
  ctx.fill();
  ctx.setLineDash([22, 14]);
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#c98a3c';
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PLUM;
  const mid = W / 2;
  const inner = cardW - 120;
  let y = pad + 80;

  if (logo) {
    const size = 150;
    ctx.save();
    roundRect(ctx, mid - size / 2, y, size, size, 34);
    ctx.clip();
    ctx.drawImage(logo, mid - size / 2, y, size, size);
    ctx.restore();
    y += size + 70;
  }

  ctx.font = `700 50px ${FONT}`;
  for (const part of wrap(ctx, text.title, inner)) {
    ctx.fillText(part, mid, y);
    y += 62;
  }
  y += 30;

  // Le cadre du code : le texte, lui, est posé par le PDF.
  const boxH = 140;
  roundRect(ctx, pad + 50, y, cardW - 100, boxH, 28);
  ctx.fillStyle = '#fff8e6';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#9c4c0c';
  ctx.stroke();
  ctx.fillStyle = PLUM;
  const line = { text: formatCode(code), baseline: y + boxH / 2 + CODE_PX * 0.29 };
  if (withCode) {
    // Le code se lit toujours de gauche à droite, même sur une carte en arabe.
    ctx.save();
    ctx.direction = 'ltr';
    ctx.font = `700 ${CODE_PX}px ${MONO}`;
    ctx.fillText(line.text, mid, line.baseline, cardW - 140);
    ctx.restore();
  }
  y += boxH + 80;

  ctx.font = `500 38px ${FONT}`;
  text.steps.forEach((step, i) => {
    for (const part of wrap(ctx, `${i + 1}. ${step}`, inner)) {
      ctx.fillText(part, mid, y);
      y += 50;
    }
    y += 14;
  });
  y += 36;

  ctx.font = `700 38px ${FONT}`;
  for (const part of wrap(ctx, text.warn, inner)) {
    ctx.fillText(part, mid, y);
    y += 50;
  }

  ctx.font = `500 32px ${FONT}`;
  ctx.globalAlpha = 0.75;
  ctx.fillText(text.date, mid, pad + cardH - 60);
  ctx.globalAlpha = 1;
  return { canvas, line };
}

// ------------------------------------------------------------ PDF

const ascii = (text: string) => new TextEncoder().encode(text);
const num = (n: number) => String(Math.round(n * 100) / 100);

/**
 * Un PDF d'une page : l'image de la carte (JPEG) sur toute la page, et le code écrit par-dessus en Courier gras, en vrai texte.
 * Le code n'a que des lettres, des chiffres et des tirets : la police standard du PDF suffit, sans rien embarquer.
 */
export function buildPdf(jpeg: Uint8Array, imageW: number, imageH: number, line: CodeLine, title: string): Uint8Array<ArrayBuffer> {
  const size = CODE_PX * TO_PT;
  const width = line.text.length * COURIER_EM * size;
  const x = (PAGE_W - width) / 2;
  const y = PAGE_H - line.baseline * TO_PT;
  const color = PLUM_RGB.map((c) => num(c / 255)).join(' ');
  const safe = line.text.replace(/[^A-Za-z0-9-]/g, '');
  const content = `q ${PAGE_W} 0 0 ${PAGE_H} 0 0 cm /Card Do Q\nBT /Code ${num(size)} Tf ${color} rg ${num(x)} ${num(y)} Td (${safe}) Tj ET\n`;
  // Titre du document : seulement des caractères sûrs (la langue du joueur peut en avoir d'autres, qui n'y servent à rien).
  const pdfTitle = title.replace(/[^\x20-\x7e]/g, '').replace(/[()\\]/g, '').trim() || 'Red Panda & the Lost Lanterns';

  const objects: (string | Uint8Array)[][] = [
    ['<< /Type /Catalog /Pages 2 0 R >>'],
    ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>'],
    [
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /XObject << /Card 5 0 R >> /Font << /Code 6 0 R >> >> /Contents 4 0 R >>`,
    ],
    [`<< /Length ${ascii(content).length} >>\nstream\n`, content, 'endstream'],
    [`<< /Type /XObject /Subtype /Image /Width ${imageW} /Height ${imageH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, '\nendstream'],
    ['<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>'],
    [`<< /Title (${pdfTitle}) /Producer (Red Panda and the Lost Lanterns) >>`],
  ];

  // En-tête, puis quatre octets hors ASCII : le fichier se lit comme binaire.
  const parts: Uint8Array[] = [new Uint8Array([...ascii('%PDF-1.4\n%'), 0xe2, 0xe3, 0xcf, 0xd3, 0x0a])];
  let offset = parts[0].length;
  const offsets: number[] = [];
  objects.forEach((chunks, i) => {
    offsets.push(offset);
    const bytes = [ascii(`${i + 1} 0 obj\n`), ...chunks.map((c) => (typeof c === 'string' ? ascii(c) : c)), ascii('\nendobj\n')];
    for (const b of bytes) {
      parts.push(b);
      offset += b.length;
    }
  });
  const xref = [
    'xref',
    `0 ${objects.length + 1}`,
    '0000000000 65535 f ',
    ...offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n `),
    'trailer',
    `<< /Size ${objects.length + 1} /Root 1 0 R /Info ${objects.length} 0 R >>`,
    'startxref',
    String(offset),
    '%%EOF',
    '',
  ].join('\n');
  parts.push(ascii(xref));

  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

function base64Bytes(dataUrl: string): Uint8Array<ArrayBuffer> {
  const raw = atob(dataUrl.slice(dataUrl.indexOf(',') + 1));
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

export type CardFormat = 'image' | 'pdf';

/**
 * Enregistre la carte du code, en image ou en PDF. Sur iPhone et iPad, la fenêtre de partage (« Enregistrer l'image » la range
 * dans Photos, « Enregistrer dans Fichiers » le PDF) ; ailleurs, un téléchargement direct. Renvoie false si la personne a annulé.
 */
export async function saveRecoveryCard(code: string, text: CardText, format: CardFormat): Promise<boolean> {
  const { canvas, line } = await drawCard(code, text, format === 'image');
  let file: File;
  if (format === 'image') {
    const png = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!png) throw new Error(t('Une erreur est survenue.'));
    file = new File([png], 'code-red-panda.png', { type: 'image/png' });
  } else {
    const jpeg = base64Bytes(canvas.toDataURL('image/jpeg', 0.9));
    if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8) throw new Error(t('Une erreur est survenue.'));
    file = new File([buildPdf(jpeg, canvas.width, canvas.height, line, text.title)], 'code-red-panda.pdf', { type: 'application/pdf' });
  }
  if (isIOS()) {
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: text.title });
        return true;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return false;
    }
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  return true;
}

import { useEffect, useRef } from 'react';

const PRESETS = {
  night: { background: '#0c0c0b', ink: '#e9e4da', warm: '#e9762b' },
  paper: { background: '#efebe3', ink: '#17150f', warm: '#c2361c' },
  ember: { background: '#160a06', ink: '#f2c48c', warm: '#ff5a1f' },
  cobalt: { background: '#0d1b4d', ink: '#dfe7ff', warm: '#ffcd3c' },
};

const SANS_STACK = '"Inter Tight", "Inter Variable", "Inter", "Helvetica Neue", Arial, system-ui, sans-serif';
const MONO_STACK = '"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace';

const FOOTER_CSS = `
.hwf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--hwf-bg); color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
}
.hwf-root canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none; }
.hwf-top {
  position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.25fr) repeat(3, minmax(0, 1fr));
  gap: 24px; padding: clamp(22px, 3.4vw, 40px) clamp(20px, 3.4vw, 44px) 0;
  font-family: var(--hwf-mono); font-size: 10.5px; letter-spacing: .18em; text-transform: uppercase; line-height: 1.75;
}
.hwf-brand strong { display: block; font-weight: 500; }
.hwf-brand span { opacity: .45; }
.hwf-col h3 { margin: 0; font: inherit; opacity: .4; font-weight: 500; }
.hwf-col ul { list-style: none; margin: 0; padding: 0; }
.hwf-col a, .hwf-up {
  color: inherit; text-decoration: none; opacity: .78; background: none; border: 0; padding: 0;
  font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%; transition: opacity .25s ease, background-size .35s cubic-bezier(.2,.7,.1,1);
}
.hwf-col a:hover, .hwf-up:hover { opacity: 1; background-size: 100% 1px; }
.hwf-col a:focus-visible, .hwf-up:focus-visible { outline: 1px solid currentColor; outline-offset: 3px; opacity: 1; }
.hwf-rule {
  position: relative; z-index: 1; display: flex; justify-content: flex-end; align-items: center; gap: 16px;
  margin: clamp(18px, 2.6vw, 30px) clamp(20px, 3.4vw, 44px) 0; padding-top: 12px;
  border-top: 0.5px solid color-mix(in srgb, var(--hwf-ink) 16%, transparent);
  font-family: var(--hwf-mono); font-size: 10.5px; letter-spacing: .18em; text-transform: uppercase;
}
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 720px) {
  .hwf-root { height: 385px !important; }
  .hwf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 18px; }
  .hwf-brand { grid-column: 1 / -1; }
}
@media (min-width: 721px) {
  .hwf-root { height: clamp(337px, calc(209px + 17vw), 454px) !important; }
}
@media (prefers-reduced-motion: reduce) {
  .hwf-col a, .hwf-up { transition: none; }
}
`;

function parseHexColor(hex) {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || '').trim());
  if (!match) return null;
  const value = match[1].length === 3
    ? match[1].split('').map((character) => character + character).join('')
    : match[1];
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ];
}

function dotRadius(coverage, gap) {
  const clampedCoverage = Math.max(0, Math.min(1, coverage));
  return Math.sqrt(clampedCoverage) * gap * 0.56;
}

function stepDot(x, y, vx, vy, homeX, homeY, pointerX, pointerY, radius) {
  const dx = x - pointerX;
  const dy = y - pointerY;
  const distanceSquared = dx * dx + dy * dy;
  if (radius > 0 && distanceSquared < radius * radius) {
    const distance = Math.sqrt(distanceSquared) + 0.001;
    const force = (1 - distance / radius) * 2.6;
    vx += (dx / distance) * force;
    vy += (dy / distance) * force;
  }
  vx = (vx + (homeX - x) * 0.05) * 0.84;
  vy = (vy + (homeY - y) * 0.05) * 0.84;
  return [x + vx, y + vy, vx, vy];
}

function warmthAt(x, y, homeX, homeY) {
  return Math.min(1, Math.hypot(x - homeX, y - homeY) / 28);
}

function fitFontSize(measuredWidth, targetWidth) {
  return measuredWidth > 0 ? (targetWidth / measuredWidth) * 100 : 0;
}

export default function HalftoneWordmarkFooter({
  wordmark = 'ANIKET',
  label = 'ANIKET',
  meta = `Frontend Developer · ©${new Date().getFullYear()}`,
  columns = [],
  backToTop = true,
  preset = 'night',
  palette,
  dotGap = 6,
  radius = 80,
  crop = 0.2,
  grain = 0.5,
  interactive = true,
  fontFamily = SANS_STACK,
  fontWeight = 800,
  monoFamily = MONO_STACK,
  height = '560px',
  className = '',
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const colors = { ...(PRESETS[preset] || PRESETS.night), ...(palette || {}) };
  const optionsRef = useRef(null);
  optionsRef.current = { colors, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark };
  const layoutKey = [
    wordmark, dotGap, crop, grain, fontFamily, fontWeight,
    colors.background, colors.ink, colors.warm,
  ].join('|');

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;
    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let heightPx = 0;
    let pixelRatio = 1;
    let pointerX = -1e5;
    let pointerY = -1e5;
    let frameId = 0;
    let visible = true;
    let awake = true;
    let shockRing = { x: 0, y: 0, time: -1 };
    let dots = new Float32Array(0);
    let dotCount = 0;
    let grainTile = null;
    const ink = parseHexColor(optionsRef.current.colors.ink) || [233, 228, 218];
    const warm = parseHexColor(optionsRef.current.colors.warm) || [233, 118, 43];

    const layout = () => {
      const options = optionsRef.current;
      const bounds = root.getBoundingClientRect();
      width = Math.max(1, Math.round(bounds.width));
      heightPx = Math.max(1, Math.round(bounds.height));
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(heightPx * pixelRatio);

      const mask = document.createElement('canvas');
      mask.width = width;
      mask.height = heightPx;
      const maskContext = mask.getContext('2d', { willReadFrequently: true });
      if (!maskContext) return;

      const word = options.wordmark || ' ';
      maskContext.font = `${options.fontWeight} 100px ${options.fontFamily}`;
      const fontSize = fitFontSize(maskContext.measureText(word).width, width * 1.02);
      maskContext.font = `${options.fontWeight} ${fontSize}px ${options.fontFamily}`;
      const measured = maskContext.measureText(word);
      const capHeight = measured.actualBoundingBoxAscent || fontSize * 0.72;
      const cropAmount = Math.max(0, Math.min(0.6, options.crop));
      maskContext.fillStyle = '#000';
      maskContext.textBaseline = 'alphabetic';
      maskContext.fillText(word, (width - measured.width) / 2, heightPx + capHeight * cropAmount);
      const alpha = maskContext.getImageData(0, 0, width, heightPx).data;

      const gap = Math.max(3, options.dotGap);
      const columnsCount = Math.ceil(width / gap);
      const rowsCount = Math.ceil(heightPx / gap);
      const points = [];
      for (let gridY = 0; gridY < rowsCount; gridY += 1) {
        for (let gridX = 0; gridX < columnsCount; gridX += 1) {
          let sum = 0;
          for (let sampleY = 0; sampleY < 3; sampleY += 1) {
            for (let sampleX = 0; sampleX < 3; sampleX += 1) {
              const samplePixelX = Math.min(width - 1, Math.floor(gridX * gap + ((sampleX + 0.5) * gap) / 3));
              const samplePixelY = Math.min(heightPx - 1, Math.floor(gridY * gap + ((sampleY + 0.5) * gap) / 3));
              sum += alpha[(samplePixelY * width + samplePixelX) * 4 + 3];
            }
          }
          const coverage = sum / (9 * 255);
          if (coverage < 0.06) continue;
          const homeX = gridX * gap + gap / 2;
          const homeY = gridY * gap + gap / 2;
          points.push(homeX, homeY, 0, 0, homeX, homeY, dotRadius(coverage, gap));
        }
      }
      dots = new Float32Array(points);
      dotCount = points.length / 7;

      grainTile = document.createElement('canvas');
      grainTile.width = 256;
      grainTile.height = 256;
      const grainContext = grainTile.getContext('2d');
      if (grainContext) {
        const image = grainContext.createImageData(256, 256);
        for (let index = 0; index < image.data.length; index += 4) {
          const value = Math.random() * 255;
          image.data[index] = image.data[index + 1] = image.data[index + 2] = value;
          image.data[index + 3] = Math.random() < 0.5 ? 0 : 255;
        }
        grainContext.putImageData(image, 0, 0);
      }
      awake = true;
    };

    const draw = (now) => {
      const options = optionsRef.current;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.fillStyle = options.colors.background;
      context.fillRect(0, 0, width, heightPx);

      const activeRadius = options.interactive && !reducedMotion ? Math.max(0, options.radius) : 0;
      const ringAge = shockRing.time < 0 ? 1e9 : now - shockRing.time;
      const ringRadius = ringAge * 0.9;
      let moving = false;
      for (let index = 0; index < dotCount; index += 1) {
        const offset = index * 7;
        let x = dots[offset];
        let y = dots[offset + 1];
        let vx = dots[offset + 2];
        let vy = dots[offset + 3];
        const homeX = dots[offset + 4];
        const homeY = dots[offset + 5];

        if (!reducedMotion) {
          if (ringAge < 900) {
            const dx = homeX - shockRing.x;
            const dy = homeY - shockRing.y;
            const distance = Math.sqrt(dx * dx + dy * dy) + 0.001;
            const band = 1 - Math.min(1, Math.abs(distance - ringRadius) / 26);
            if (band > 0) {
              const force = band * 3.2 * (1 - ringAge / 900);
              vx += (dx / distance) * force;
              vy += (dy / distance) * force;
            }
          }
          [x, y, vx, vy] = stepDot(x, y, vx, vy, homeX, homeY, pointerX, pointerY, activeRadius);
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - homeX) + Math.abs(y - homeY) > 0.05) {
            moving = true;
          } else {
            x = homeX;
            y = homeY;
            vx = 0;
            vy = 0;
          }
          dots[offset] = x;
          dots[offset + 1] = y;
          dots[offset + 2] = vx;
          dots[offset + 3] = vy;
        }

        const warmth = warmthAt(x, y, homeX, homeY);
        context.fillStyle = warmth > 0.02
          ? `rgb(${Math.round(ink[0] + (warm[0] - ink[0]) * warmth)},${Math.round(ink[1] + (warm[1] - ink[1]) * warmth)},${Math.round(ink[2] + (warm[2] - ink[2]) * warmth)})`
          : options.colors.ink;
        context.beginPath();
        context.arc(x, y, dots[offset + 6], 0, 6.2832);
        context.fill();
      }

      if (grainTile && options.grain > 0) {
        context.globalAlpha = Math.min(1, options.grain) * 0.09;
        context.globalCompositeOperation = 'overlay';
        const pattern = context.createPattern(grainTile, 'repeat');
        if (pattern) {
          context.fillStyle = pattern;
          context.fillRect(0, 0, width, heightPx);
        }
        context.globalAlpha = 1;
        context.globalCompositeOperation = 'source-over';
      }
      awake = moving || ringAge < 900 || pointerX > -1e4;
    };

    const loop = (now) => {
      frameId = 0;
      if (!visible) return;
      draw(now);
      if (awake) frameId = requestAnimationFrame(loop);
    };
    const wake = () => {
      awake = true;
      if (!frameId && visible) frameId = requestAnimationFrame(loop);
    };
    const toLocal = (event) => {
      const bounds = canvas.getBoundingClientRect();
      return [event.clientX - bounds.left, event.clientY - bounds.top];
    };
    const onMove = (event) => {
      if (!optionsRef.current.interactive) return;
      [pointerX, pointerY] = toLocal(event);
      wake();
    };
    const onLeave = () => {
      pointerX = -1e5;
      pointerY = -1e5;
      wake();
    };
    const onDown = (event) => {
      if (!optionsRef.current.interactive || reducedMotion) return;
      if (event.target.closest('a,button')) return;
      [shockRing.x, shockRing.y] = toLocal(event);
      shockRing.time = performance.now();
      wake();
    };

    layout();
    draw(performance.now());
    wake();
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);

    const resizeObserver = new ResizeObserver(() => {
      layout();
      wake();
    });
    resizeObserver.observe(root);
    const intersectionObserver = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) wake();
    });
    intersectionObserver.observe(root);

    let alive = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return;
        layout();
        wake();
      });
    }

    return () => {
      alive = false;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
    };
  }, [layoutKey]);

  return (
    <footer
      ref={rootRef}
      className={`hwf-root ${className}`}
      style={{
        height,
        '--hwf-bg': colors.background,
        '--hwf-ink': colors.ink,
        '--hwf-mono': monoFamily,
      }}
    >
      <style>{FOOTER_CSS}</style>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hwf-sr">{wordmark}</span>
      <div className="hwf-top">
        <div className="hwf-brand">
          <strong>{label}</strong>
          <span>{meta}</span>
        </div>
        {columns.map((column) => (
          <nav className="hwf-col" key={column.title} aria-label={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href || '#'}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {backToTop && (
        <div className="hwf-rule">
          <button
            type="button"
            className="hwf-up"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top ↑
          </button>
        </div>
      )}
    </footer>
  );
}

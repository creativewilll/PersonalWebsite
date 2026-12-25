/* eslint-disable react-refresh/only-export-components -- Header imports the season and toggle helpers from this module. */
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';

/** Header toggle and this overlay share one preference key. Missing means on. */
export const SNOW_STORAGE_KEY = 'ws-snow-enabled';

/** Dispatched after the preference flips so open tabs and this overlay stay in sync. */
export const SNOW_TOGGLE_EVENT = 'ws-snow-toggle';

const TONE_COLOR = {
  white: '#fffdf8',
  gold: '#f0d48a',
  frost: '#d5e6fb',
} as const;

const CRYSTAL_ARM =
  'M16 1.35 17.2 14.05 16 16 14.8 14.05Z M16 5.7 19.35 7.55 16 8.05 12.65 7.55Z';

const CRYSTAL_TURNS = [0, 60, 120, 180, 240, 300] as const;

const FLAKE_COUNT = 36;

type FlakeTone = keyof typeof TONE_COLOR;
type FlakeKind = 'crystal' | 'dot';

interface Flake {
  id: number;
  kind: FlakeKind;
  depth: 0 | 1 | 2;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  sway: number;
  swayDuration: number;
  opacity: number;
  tone: FlakeTone;
  blur: number;
}

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * December through March, local time.
 * April–November (`month > 2 && month < 11`) is off, so the effect ends March 31.
 */
export function isWinterSeasonNow(): boolean {
  const month = new Date().getMonth();
  return month === 11 || month <= 2;
}

function readSnowEnabled(): boolean {
  try {
    return window.localStorage.getItem(SNOW_STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
}

/** Playwright's prerender browser sets this. Flakes must not enter static HTML. */
function isPrerenderSnapshot(): boolean {
  return typeof navigator !== 'undefined' && navigator.webdriver === true;
}

/** True only when the season, route, motion, and saved preference all allow flakes. */
export function isSnowfallActive(): boolean {
  if (typeof window === 'undefined') return false;
  if (!isWinterSeasonNow()) return false;
  if (window.location.pathname.startsWith('/music')) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (isPrerenderSnapshot()) return false;
  return readSnowEnabled();
}

/**
 * Flips `ws-snow-enabled` and tells listeners immediately.
 * Returns the new preference (`true` = on). Header can call this, or write the
 * key itself and dispatch `ws-snow-toggle`.
 */
export function toggleSnowfall(): boolean {
  if (typeof window === 'undefined') return false;
  const next = !readSnowEnabled();
  try {
    window.localStorage.setItem(SNOW_STORAGE_KEY, next ? 'true' : 'false');
  } catch {
    return readSnowEnabled();
  }
  window.dispatchEvent(new CustomEvent(SNOW_TOGGLE_EVENT, { detail: { enabled: next } }));
  return next;
}

function buildFlakes(count: number): Flake[] {
  const rand = mulberry32(0x20261217);
  const tones: FlakeTone[] = ['white', 'gold', 'frost'];

  return Array.from({ length: count }, (_, id) => {
    const depth = (id % 3) as 0 | 1 | 2;
    const roll = rand();
    let kind: FlakeKind;
    if (depth === 0) kind = roll > 0.4 ? 'dot' : 'crystal';
    else if (depth === 2) kind = roll > 0.22 ? 'crystal' : 'dot';
    else kind = roll > 0.5 ? 'crystal' : 'dot';
    const sizeBand = depth === 0 ? 3.5 + rand() * 3.5 : depth === 1 ? 7 + rand() * 5 : 12 + rand() * 7;
    const duration = depth === 0 ? 22 + rand() * 12 : depth === 1 ? 14 + rand() * 8 : 9 + rand() * 5;

    return {
      id,
      kind,
      depth,
      left: 1 + rand() * 98,
      size: kind === 'dot' ? sizeBand * 0.75 : sizeBand,
      duration,
      delay: -rand() * duration,
      drift: (rand() - 0.5) * (depth === 2 ? 72 : 34),
      sway: (5 + rand() * 14) * (depth === 2 ? 1.25 : 0.85),
      swayDuration: 3.1 + rand() * 3.6,
      opacity: depth === 0 ? 0.3 + rand() * 0.2 : depth === 1 ? 0.48 + rand() * 0.22 : 0.68 + rand() * 0.22,
      tone: tones[id % tones.length],
      blur: kind === 'dot' ? (depth === 0 ? 1.35 : 0.45) : 0,
    };
  });
}

function flakeStyle(flake: Flake): CSSProperties {
  return {
    '--ws-left': `${flake.left.toFixed(2)}%`,
    '--ws-size': `${flake.size.toFixed(2)}px`,
    '--ws-duration': `${flake.duration.toFixed(2)}s`,
    '--ws-delay': `${flake.delay.toFixed(2)}s`,
    '--ws-drift': `${flake.drift.toFixed(2)}px`,
    '--ws-sway': `${flake.sway.toFixed(2)}px`,
    '--ws-sway-duration': `${flake.swayDuration.toFixed(2)}s`,
    '--ws-opacity': flake.opacity.toFixed(3),
    '--ws-color': TONE_COLOR[flake.tone],
    '--ws-blur': `${flake.blur.toFixed(2)}px`,
  } as CSSProperties;
}

function CrystalGlyph() {
  return (
    <svg className="ws-snowflake__glyph" viewBox="0 0 32 32" aria-hidden="true">
      <g fill="currentColor">
        <circle cx="16" cy="16" r="6.5" opacity="0.16" />
        {CRYSTAL_TURNS.map((turn) => (
          <path key={turn} d={CRYSTAL_ARM} transform={`rotate(${turn} 16 16)`} />
        ))}
        <circle cx="16" cy="16" r="1.7" />
      </g>
    </svg>
  );
}

/**
 * Client-only winter overlay. The first paint (SSR and Playwright prerender)
 * is `null`; flakes mount in an effect, and only in December–March.
 */
export function SnowfallOverlay() {
  const { pathname } = useLocation();
  const flakesRef = useRef<Flake[] | null>(null);
  const [flakes, setFlakes] = useState<Flake[] | null>(null);

  useEffect(() => {
    const sync = () => {
      if (!isSnowfallActive()) {
        setFlakes(null);
        return;
      }
      if (flakesRef.current === null) {
        flakesRef.current = buildFlakes(FLAKE_COUNT);
      }
      setFlakes(flakesRef.current);
    };

    // The click handler may write localStorage before or after this event.
    const onToggle = () => {
      queueMicrotask(sync);
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== SNOW_STORAGE_KEY) return;
      sync();
    };

    sync();
    window.addEventListener(SNOW_TOGGLE_EVENT, onToggle);
    window.addEventListener('storage', onStorage);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener('change', sync);

    return () => {
      window.removeEventListener(SNOW_TOGGLE_EVENT, onToggle);
      window.removeEventListener('storage', onStorage);
      motionQuery.removeEventListener('change', sync);
    };
  }, [pathname]);

  if (!flakes) return null;

  return (
    <div
      className="ws-snowfield pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="ws-snowflake"
          data-kind={flake.kind}
          data-depth={flake.depth}
          style={flakeStyle(flake)}
        >
          <span className="ws-snowflake__sway">
            {flake.kind === 'crystal' ? (
              <CrystalGlyph />
            ) : (
              <span className="ws-snowflake__glyph ws-snowflake__glyph--dot" />
            )}
          </span>
        </span>
      ))}
    </div>
  );
}

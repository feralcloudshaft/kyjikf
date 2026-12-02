// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * Query-parameter parsing helpers — fail-safe numeric bounds.
 * Number('7\' OR ...') is NaN; NaN propagates through Math.min and
 * crashes date math downstream (500). Every numeric query param goes
 * through intParam: non-finite ⇒ default, then clamp.
 */
export function intParam(raw: string | undefined, def: number, min: number, max: number): number {
  // Number('') is 0 — treat blank as absent, not as a valid zero.
  if (raw === undefined || raw.trim() === '') return def;
  const n = Number(raw);
  if (!Number.isFinite(n)) return def;
  return Math.min(Math.max(Math.trunc(n), min), max);
}

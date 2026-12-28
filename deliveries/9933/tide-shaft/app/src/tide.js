export const dt = 1 / 120;
export const draft = kg => Math.min(48, Math.max(12, 12 + 0.35 * kg));
export const tide = (t, map) => 460 + 48 * Math.sin(Math.PI*t/8 + map.phase);
export const speed = (t, map) => 6 * Math.PI * Math.cos(Math.PI*t/8 + map.phase);

export function deck(p, s, tick=s.tick) {
  if (p.kind !== 'float') return p.y;
  return tide(tick*dt,s.map) + p.y + s.offset[p.id];
}

export function floatTick(s) {
  for (const p of s.map.pads) {
    if (p.kind !== 'float') continue;
    const mass = s.on === p.id ? s.map.kg : 0;
    const before = s.offset[p.id];
    const delta = Math.min(0.7, Math.max(-0.7, draft(mass) - before));
    s.offset[p.id] += delta;
    s.rate[p.id] = speed(s.tick*dt,s.map) + delta/dt;
  }
}

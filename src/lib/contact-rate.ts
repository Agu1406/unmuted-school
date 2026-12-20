const WINDOW_MS = 60 * 60 * 1000;
const MAX_HITS = 5;

const hits = new Map<string, number[]>();

export function consumeContactSlot(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

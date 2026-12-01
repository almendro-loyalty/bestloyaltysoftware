// Rebooking chair calendar: a six-week window with each client's next visit and reminder.
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAY = 86400000;
export const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
export const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
export const fmt = (t: number) => { const d = new Date(t); return `${MON[d.getUTCMonth()]} ${d.getUTCDate()}`; };
export type Client = { name: string; service: string; last: string; weeks: number };
export function plan(start: string, lead: number, clients: Client[]) {
  const s = parse(start);
  const weekStarts = [0, 1, 2, 3, 4, 5].map((i) => s + i * 7 * DAY);
  const rows = clients.filter((c) => c.last && c.weeks > 0).map((c) => {
    const last = parse(c.last); const step = c.weeks * 7 * DAY;
    const cells = Array.from({ length: 6 }, () => ({ cut: false, rem: false }));
    let next = last + step; let overdue = 0;
    if (next < s) { overdue = Math.round((s - next) / DAY); }
    const visits: number[] = [];
    for (let v = last + step; v < s + 42 * DAY; v += step) if (v >= s) visits[visits.length] = v;
    for (const v of visits) {
      cells[Math.floor((v - s) / (7 * DAY))].cut = true;
      const r = v - lead * DAY; if (r >= s) cells[Math.floor((r - s) / (7 * DAY))].rem = true;
    }
    const first = overdue ? s : visits[0];
    const reminder = first !== undefined ? (overdue ? s : Math.max(first - lead * DAY, s)) : undefined;
    return { ...c, next: first, overdue, reminder, cells, visits: visits.length, perYear: Math.round((52 / c.weeks) * 10) / 10 };
  });
  const perYear = Math.round(rows.reduce((a, r) => a + 52 / r.weeks, 0) * 10) / 10;
  return { weekStarts, rows, perYear, inWindow: rows.reduce((a, r) => a + r.visits, 0) };
}

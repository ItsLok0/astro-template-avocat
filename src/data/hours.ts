import { site } from './site';

const abbr = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const fmt = (h: (typeof site.hours)[number]) =>
  h ? h.map(([a, b]) => `${a.replace(':', 'h')}–${b.replace(':', 'h')}`).join(' · ') : 'fermé';

// Résumé des horaires généré depuis les réglages : regroupe les jours consécutifs identiques,
// du lundi au dimanche, et omet les jours fermés. Ex. « Lun.–jeu. 09h00–12h30 · … · Ven. … ».
export function hoursSummary(): string {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const groups: { days: number[]; text: string }[] = [];
  for (const d of order) {
    const text = fmt(site.hours[d]);
    if (text === 'fermé') continue;
    const last = groups[groups.length - 1];
    const prev = last?.days[last.days.length - 1];
    const consecutive = prev !== undefined && order.indexOf(prev) === order.indexOf(d) - 1;
    if (last && last.text === text && consecutive) last.days.push(d);
    else groups.push({ days: [d], text });
  }
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return groups
    .map(({ days, text }) => {
      const label = days.length > 1 ? `${cap(abbr[days[0]])}–${abbr[days[days.length - 1]]}` : cap(abbr[days[0]]);
      return `${label} ${text}`;
    })
    .join(' · ');
}

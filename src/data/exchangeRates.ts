export interface RateDay { date: string; USD: number; EUR: number }
export const currencies = ['USD', 'EUR'] as const;
export const backup: RateDay[] = [
  { date: '2026-11-26', USD: 3552.43, EUR: 3897.12 },
  { date: '2026-11-27', USD: 3490.65, EUR: 3820.34 },
  { date: '2026-11-30', USD: 3504.59, EUR: 3815.14 },
  { date: '2026-12-01', USD: 3517.63, EUR: 3820.82 },
  { date: '2026-12-02', USD: 3451.12, EUR: 3741.01 },
];
const money = new Intl.NumberFormat('es-CO', {style:'currency', currency:'COP', minimumFractionDigits:2});
const shortDate = new Intl.DateTimeFormat('es-CO', {day:'numeric', month:'short', timeZone:'UTC'});
export const amount = (value: number) => money.format(value);
export const label = (date: string) => shortDate.format(new Date(date));
export function points(days: RateDay[], currency: 'USD' | 'EUR') {
  const values = days.map(day => day[currency]);
  const low = Math.min(...values), high = Math.max(...values);
  return values.map((value, i) => {
    const x = 34 + 272 * i / (days.length - 1);
    const y = high === low ? 58 : 86 - 56 * (value - low) / (high - low);
    return { x, y, value: amount(value), date: label(days[i].date).replace(' de ', ' ') };
  });
}

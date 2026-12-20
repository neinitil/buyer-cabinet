export function formatKopecksToRub(kopecks: number | null): string {
  if (kopecks === null) return '—';
  const rubles = kopecks / 100;
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rubles);
}

const MOSCOW_TZ = 'Europe/Moscow';

const WEEKDAYS_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const MONTHS_SHORT = [
  'янв',
  'фев',
  'мар',
  'апр',
  'мая',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
];

export function toMoscowDateKey(value: string | Date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: MOSCOW_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(value));
}

export function formatTime(value: string | Date) {
  return new Intl.DateTimeFormat('ru-RU', {
    timeZone: MOSCOW_TZ,
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

export function formatDateLong(value: string | Date) {
  return new Intl.DateTimeFormat('ru-RU', {
    timeZone: MOSCOW_TZ,
    day: 'numeric',
    month: 'long',
    weekday: 'long',
  }).format(new Date(value));
}

export function parseDateKeyParts(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const utcApprox = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return {
    day,
    monthShort: MONTHS_SHORT[month - 1],
    weekday: WEEKDAYS_SHORT[utcApprox.getUTCDay()],
  };
}

export function addDaysToDateKey(dateKey: string, days: number) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days, 12, 0, 0));
  return date.toISOString().slice(0, 10);
}

export function buildDateStrip(centerKey: string, span = 14) {
  const keys: string[] = [];
  for (let i = 0; i < span; i += 1) {
    keys.push(addDaysToDateKey(centerKey, i));
  }
  return keys;
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
}

export function statusLabel(status: string) {
  switch (status) {
    case 'OPEN':
      return 'Есть места';
    case 'ALMOST_FULL':
      return 'Почти нет мест';
    case 'FULL':
      return 'Нет мест';
    case 'CANCELED':
      return 'Отменено';
    default:
      return status;
  }
}

export function pluralSpots(count: number) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} место`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} места`;
  }
  return `${count} мест`;
}

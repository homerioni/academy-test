import { FilterQuery } from 'mongoose';

export function moscowDayStart(dateKey: string) {
  return new Date(`${dateKey}T00:00:00.000+03:00`);
}

export function moscowDayEnd(dateKey: string) {
  return new Date(`${dateKey}T23:59:59.999+03:00`);
}

export function applyMoscowDateRange(
  filter: FilterQuery<{ startsAt: Date }>,
  from?: string,
  to?: string,
) {
  const range: { $gte?: Date; $lte?: Date } = {};
  if (from) range.$gte = moscowDayStart(from);
  if (to) range.$lte = moscowDayEnd(to);
  if (Object.keys(range).length) {
    filter.startsAt = range;
  }
}

export function toMoscowDateKey(value: Date) {
  return value.toLocaleDateString('en-CA', {
    timeZone: 'Europe/Moscow',
  });
}

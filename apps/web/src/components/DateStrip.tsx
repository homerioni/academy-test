import {
  parseDateKeyParts,
} from '../utils/date';
import styles from './TrialSchedule.module.css';

type Props = {
  dates: string[];
  selected: string;
  datesWithSlots: Set<string>;
  onSelect: (date: string) => void;
};

export function DateStrip({
  dates,
  selected,
  datesWithSlots,
  onSelect,
}: Props) {
  return (
    <div className={styles.dates} role="listbox" aria-label="Дата">
      {dates.map((dateKey) => {
        const parts = parseDateKeyParts(dateKey);
        const active = dateKey === selected;
        const hasSlots = datesWithSlots.has(dateKey);

        return (
          <button
            key={dateKey}
            type="button"
            role="option"
            aria-selected={active}
            className={[
              styles.date,
              active ? styles.dateActive : '',
              hasSlots ? styles.dateHasSlots : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => onSelect(dateKey)}
          >
            <span>{parts.weekday}</span>
            <strong>{parts.day}</strong>
            <span>{parts.monthShort}</span>
          </button>
        );
      })}
    </div>
  );
}

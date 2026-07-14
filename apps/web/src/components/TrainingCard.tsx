import type { TrialTraining } from '../types';
import {
  formatTime,
  pluralSpots,
  statusLabel,
} from '../utils/date';
import styles from './TrialSchedule.module.css';

type Props = {
  training: TrialTraining;
  onOpen: (id: string) => void;
};

function statusClass(status: TrialTraining['status']) {
  if (status === 'FULL') return styles.statusFull;
  if (status === 'CANCELED') return styles.statusCanceled;
  if (status === 'ALMOST_FULL') return styles.statusAlmost;
  return undefined;
}

export function TrainingCard({ training, onOpen }: Props) {
  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onOpen(training.id)}
    >
      <div>
        <span className={`${styles.status} ${statusClass(training.status) ?? ''}`}>
          {statusLabel(training.status)}
        </span>
        <h2>{training.title}</h2>
        <div className={styles.meta}>
          {training.station ? <span>{training.station.name}</span> : null}
          {training.trainer ? <span>{training.trainer.fullName}</span> : null}
          <span>{training.durationMinutes} мин</span>
          {training.status !== 'CANCELED' ? (
            <span>осталось: {pluralSpots(training.spotsLeft)}</span>
          ) : null}
        </div>
        {training.station ? (
          <div className={styles.address}>
            {training.station.address}
            {training.station.metro ? ` · м. ${training.station.metro}` : ''}
          </div>
        ) : null}
      </div>
      <div className={styles.cardSide}>
        <strong>{formatTime(training.startsAt)}</strong>
        <span>{formatTime(training.endsAt)}</span>
      </div>
    </button>
  );
}

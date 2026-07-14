import { useEffect, useState } from 'react';
import { api } from '../api';
import type { TrialTraining } from '../types';
import {
  formatDateLong,
  formatPrice,
  formatTime,
  pluralSpots,
  statusLabel,
} from '../utils/date';
import styles from './TrialSchedule.module.css';

type Props = {
  trainingId: string;
  onBack: () => void;
};

export function TrainingDetail({ trainingId, onBack }: Props) {
  const [training, setTraining] = useState<TrialTraining | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await api.getTrialTraining(trainingId);
        if (!cancelled) setTraining(data);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Не удалось открыть тренировку',
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [trainingId]);

  if (loading) {
    return <div className={styles.loading}>Загружаем карточку тренировки…</div>;
  }

  if (error || !training) {
    return (
      <div className={styles.detail}>
        <div className={styles.error}>{error ?? 'Тренировка не найдена'}</div>
        <button type="button" className={styles.ghost} onClick={onBack}>
          Назад к расписанию
        </button>
      </div>
    );
  }

  const canSignup =
    training.status === 'OPEN' || training.status === 'ALMOST_FULL';

  return (
    <div className={styles.detail}>
      <div className={styles.detailHead}>
        <span
          className={`${styles.status} ${
            training.status === 'FULL'
              ? styles.statusFull
              : training.status === 'CANCELED'
                ? styles.statusCanceled
                : training.status === 'ALMOST_FULL'
                  ? styles.statusAlmost
                  : ''
          }`}
        >
          {statusLabel(training.status)}
        </span>
        <h1>{training.title}</h1>
        <div className={styles.detailMeta}>
          <span>{formatDateLong(training.startsAt)}</span>
          <span>
            {formatTime(training.startsAt)}–{formatTime(training.endsAt)}
          </span>
        </div>
      </div>

      <div className={styles.facts}>
        <div>
          <span>Станция</span>
          <strong>{training.station?.name ?? '—'}</strong>
        </div>
        <div>
          <span>Тренер</span>
          <strong>{training.trainer?.fullName ?? '—'}</strong>
        </div>
        <div>
          <span>Длительность</span>
          <strong>{training.durationMinutes} минут</strong>
        </div>
        <div>
          <span>Места</span>
          <strong>
            {training.spotsLeft > 0
              ? `осталось ${pluralSpots(training.spotsLeft)}`
              : 'нет свободных мест'}
          </strong>
        </div>
        <div>
          <span>Стоимость первой тренировки</span>
          <div className={styles.priceRow}>
            <strong>{formatPrice(training.priceRub)}</strong>
            {training.regularPriceRub ? (
              <del>{formatPrice(training.regularPriceRub)}</del>
            ) : null}
          </div>
        </div>
        <div>
          <span>Адрес</span>
          <strong>
            {training.station
              ? `${training.station.address}${
                  training.station.metro
                    ? ` · м. ${training.station.metro}`
                    : ''
                }`
              : '—'}
          </strong>
        </div>
      </div>

      <p className={styles.copy}>{training.description}</p>

      {training.importantNotes.length > 0 ? (
        <div className={styles.noteBlock}>
          <span>Важно</span>
          <ul className={styles.notes}>
            {training.importantNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {notice ? <div className={styles.toast}>{notice}</div> : null}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primary}
          disabled={!canSignup}
          onClick={() =>
            setNotice(
              'Онлайн-запись скоро будет доступна. Пока можно выбрать слот и прийти на станцию.',
            )
          }
        >
          {canSignup ? 'Записаться' : 'Запись недоступна'}
        </button>
      </div>
    </div>
  );
}

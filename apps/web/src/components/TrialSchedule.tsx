import { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import type {
  StationListItem,
  TrainerListItem,
  TrialTraining,
} from '../types';
import {
  addDaysToDateKey,
  buildDateStrip,
  toMoscowDateKey,
} from '../utils/date';
import { DateStrip } from './DateStrip';
import { TrainingCard } from './TrainingCard';
import { TrainingDetail } from './TrainingDetail';
import styles from './TrialSchedule.module.css';

type View =
  | { kind: 'list' }
  | { kind: 'detail'; trainingId: string };

export function TrialSchedule() {
  const today = useMemo(() => toMoscowDateKey(new Date()), []);
  const dateStrip = useMemo(() => buildDateStrip(today, 14), [today]);

  const [view, setView] = useState<View>({ kind: 'list' });
  const [selectedDate, setSelectedDate] = useState(today);
  const [stationId, setStationId] = useState('');
  const [trainerId, setTrainerId] = useState('');
  const [stations, setStations] = useState<StationListItem[]>([]);
  const [trainers, setTrainers] = useState<TrainerListItem[]>([]);
  const [datesWithSlots, setDatesWithSlots] = useState<Set<string>>(
    () => new Set(),
  );
  const [items, setItems] = useState<TrialTraining[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      try {
        const [stationsData, trainersData, dates] = await Promise.all([
          api.getStations(),
          api.getTrainers(),
          api.getDates(today, addDaysToDateKey(today, 13)),
        ]);

        if (cancelled) return;
        setStations(stationsData);
        setTrainers(trainersData);
        setDatesWithSlots(new Set(dates));

        setSelectedDate((current) =>
          dates.length > 0 && !dates.includes(current) ? dates[0] : current,
        );
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Не удалось загрузить справочники',
          );
        }
      }
    }

    bootstrap();
    return () => {
      cancelled = true;
    };
  }, [today]);

  useEffect(() => {
    if (view.kind !== 'list') return;

    let cancelled = false;

    async function loadList(isRefresh = false) {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      try {
        const data = await api.getTrialTrainings({
          date: selectedDate,
          stationId: stationId || undefined,
          trainerId: trainerId || undefined,
        });
        if (!cancelled) setItems(data);
      } catch (err) {
        if (!cancelled) {
          setItems([]);
          setError(
            err instanceof Error
              ? err.message
              : 'Не удалось загрузить расписание',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    }

    loadList();
    return () => {
      cancelled = true;
    };
  }, [selectedDate, stationId, trainerId, view.kind]);

  async function handleRefresh() {
    setRefreshing(true);
    setError(null);
    try {
      const [dates, data] = await Promise.all([
        api.getDates(today, addDaysToDateKey(today, 13)),
        api.getTrialTrainings({
          date: selectedDate,
          stationId: stationId || undefined,
          trainerId: trainerId || undefined,
        }),
      ]);
      setDatesWithSlots(new Set(dates));
      setItems(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Не удалось обновить расписание',
      );
    } finally {
      setRefreshing(false);
    }
  }

  if (view.kind === 'detail') {
    return (
      <div className={styles.page}>
        <header className={styles.header}>
          <button
            type="button"
            className={styles.back}
            aria-label="Назад"
            onClick={() => setView({ kind: 'list' })}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M15 18l-6-6 6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className={styles.headerTitle}>
            <span className={styles.eyebrow}>Пробные тренировки</span>
            <h1 className={styles.title}>Карточка занятия</h1>
          </div>
        </header>
        <section className={styles.section}>
          <TrainingDetail
            trainingId={view.trainingId}
            onBack={() => setView({ kind: 'list' })}
          />
        </section>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerTitle}>
          <span className={styles.eyebrow}>ПадлхАБ</span>
          <h1 className={styles.title}>Первые пробные тренировки</h1>
        </div>
      </header>

      <section className={styles.section}>
        <p className={styles.subtitle}>
          Ознакомительные занятия один на один с тренером Академии.
        </p>

        <DateStrip
          dates={dateStrip}
          selected={selectedDate}
          datesWithSlots={datesWithSlots}
          onSelect={setSelectedDate}
        />

        <div className={styles.filterbar}>
          <label className={styles.filter}>
            <span>Станция</span>
            <select
              value={stationId}
              onChange={(event) => setStationId(event.target.value)}
            >
              <option value="">Все станции</option>
              {stations.map((station) => (
                <option key={station._id} value={station._id}>
                  {station.name}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.filter}>
            <span>Тренер</span>
            <select
              value={trainerId}
              onChange={(event) => setTrainerId(event.target.value)}
            >
              <option value="">Все тренеры</option>
              {trainers.map((trainer) => (
                <option key={trainer._id} value={trainer._id}>
                  {trainer.fullName}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className={styles.refresh}
            aria-label="Обновить"
            disabled={refreshing}
            onClick={handleRefresh}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-2.6-6.3" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
          </button>
        </div>

        {error ? <div className={styles.error}>{error}</div> : null}

        {loading ? (
          <div className={styles.loading}>Загружаем расписание…</div>
        ) : items.length === 0 ? (
          <div className={styles.empty}>
            На выбранную дату нет доступных пробных тренировок. Попробуйте другую
            дату или сбросьте фильтры.
          </div>
        ) : (
          <div className={styles.list}>
            {items.map((training) => (
              <TrainingCard
                key={training.id}
                training={training}
                onOpen={(id) => setView({ kind: 'detail', trainingId: id })}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

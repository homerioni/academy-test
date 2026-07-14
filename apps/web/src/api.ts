import type {
  StationListItem,
  TrainerListItem,
  TrialTraining,
} from './types';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Ошибка запроса: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export type TrialTrainingsQuery = {
  date?: string;
  stationId?: string;
  trainerId?: string;
  from?: string;
  to?: string;
};

function toQuery(params: Record<string, string | undefined>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

export const api = {
  getStations: () => request<StationListItem[]>('/stations'),
  getTrainers: () => request<TrainerListItem[]>('/trainers'),
  getDates: (from?: string, to?: string) =>
    request<string[]>(`/trial-trainings/meta/dates${toQuery({ from, to })}`),
  getTrialTrainings: (query: TrialTrainingsQuery) =>
    request<TrialTraining[]>(
      `/trial-trainings${toQuery({
        date: query.date,
        stationId: query.stationId,
        trainerId: query.trainerId,
        from: query.from,
        to: query.to,
      })}`,
    ),
  getTrialTraining: (id: string) =>
    request<TrialTraining>(`/trial-trainings/${id}`),
};

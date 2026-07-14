import { TrialTrainingStatus } from './trial-training.schema';

type LeanStation = {
  _id: { toString(): string };
  name: string;
  city: string;
  address: string;
  metro?: string;
  slug: string;
};

type LeanTrainer = {
  _id: { toString(): string };
  fullName: string;
  role?: string;
};

type LeanTraining = {
  _id: { toString(): string };
  title: string;
  direction: string;
  status: TrialTrainingStatus;
  stationId: LeanStation | { toString(): string };
  trainerId: LeanTrainer | { toString(): string };
  startsAt: Date;
  endsAt: Date;
  capacity: number;
  bookedCount: number;
  priceRub: number;
  regularPriceRub?: number;
  description: string;
  importantNotes: string[];
  durationMinutes: number;
  isPublic: boolean;
};

function spotsLeft(capacity: number, bookedCount: number) {
  return Math.max(capacity - bookedCount, 0);
}

function resolveStatus(
  status: TrialTrainingStatus,
  capacity: number,
  bookedCount: number,
): TrialTrainingStatus {
  if (status === 'CANCELED') return 'CANCELED';
  const left = spotsLeft(capacity, bookedCount);
  if (left <= 0) return 'FULL';
  if (left === 1 && capacity > 1) return 'ALMOST_FULL';
  return 'OPEN';
}

export function mapTrialTraining(doc: LeanTraining) {
  const station =
    doc.stationId && typeof doc.stationId === 'object' && 'name' in doc.stationId
      ? (doc.stationId as LeanStation)
      : null;
  const trainer =
    doc.trainerId && typeof doc.trainerId === 'object' && 'fullName' in doc.trainerId
      ? (doc.trainerId as LeanTrainer)
      : null;

  const remaining = spotsLeft(doc.capacity, doc.bookedCount);
  const status = resolveStatus(doc.status, doc.capacity, doc.bookedCount);

  return {
    id: doc._id.toString(),
    title: doc.title,
    direction: doc.direction,
    status,
    startsAt: doc.startsAt,
    endsAt: doc.endsAt,
    capacity: doc.capacity,
    bookedCount: doc.bookedCount,
    spotsLeft: remaining,
    priceRub: doc.priceRub,
    regularPriceRub: doc.regularPriceRub ?? null,
    description: doc.description,
    importantNotes: doc.importantNotes ?? [],
    durationMinutes: doc.durationMinutes,
    isPublic: doc.isPublic,
    station: station
      ? {
          id: station._id.toString(),
          name: station.name,
          city: station.city,
          address: station.address,
          metro: station.metro ?? null,
          slug: station.slug,
        }
      : null,
    trainer: trainer
      ? {
          id: trainer._id.toString(),
          fullName: trainer.fullName,
          role: trainer.role ?? null,
        }
      : null,
  };
}

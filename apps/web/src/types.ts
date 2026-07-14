export type TrialTrainingStatus = 'OPEN' | 'ALMOST_FULL' | 'FULL' | 'CANCELED';

export type Station = {
  id: string;
  name: string;
  city: string;
  address: string;
  metro: string | null;
  slug: string;
};

export type Trainer = {
  id: string;
  fullName: string;
  role: string | null;
};

export type TrialTraining = {
  id: string;
  title: string;
  direction: string;
  status: TrialTrainingStatus;
  startsAt: string;
  endsAt: string;
  capacity: number;
  bookedCount: number;
  spotsLeft: number;
  priceRub: number;
  regularPriceRub: number | null;
  description: string;
  importantNotes: string[];
  durationMinutes: number;
  isPublic: boolean;
  station: Station | null;
  trainer: Trainer | null;
};

export type StationListItem = {
  _id: string;
  slug: string;
  name: string;
  city: string;
  address: string;
  metro?: string;
};

export type TrainerListItem = {
  _id: string;
  fullName: string;
  role?: string;
};

import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Station, StationDocument } from '../stations/station.schema';
import { Trainer, TrainerDocument } from '../trainers/trainer.schema';
import {
  TrialTraining,
  TrialTrainingDocument,
} from '../trial-trainings/trial-training.schema';

const STATIONS = [
  {
    slug: 'nagatino',
    name: 'Нагатино',
    city: 'Москва',
    address: '1-й Нагатинский пр., 2, стр. 40БН',
    metro: 'Нагатинская',
    mapPoint: { lat: 55.6826, lng: 37.6371 },
  },
  {
    slug: 'skolkovo',
    name: 'Сколково',
    city: 'Москва',
    address: 'Большой бульвар, 42, стр. 1',
    metro: 'Сколково',
    mapPoint: { lat: 55.6995, lng: 37.3593 },
  },
  {
    slug: 'seligerskaya',
    name: 'Селигерская',
    city: 'Москва',
    address: 'ул. Библиотечная, 21',
    metro: 'Селигерская',
    mapPoint: { lat: 55.869, lng: 37.548 },
  },
  {
    slug: 'yasenevo',
    name: 'Ясенево',
    city: 'Москва',
    address: 'Новоясеневский пр-т, 1А',
    metro: 'Ясенево',
    mapPoint: { lat: 55.6062, lng: 37.5333 },
  },
] as const;

const TRAINERS = [
  { fullName: 'Кирилл Твердохлеб', role: 'Тренер Академии' },
  { fullName: 'Анна Мокроусова', role: 'Старший тренер' },
  { fullName: 'Иван Сергеев', role: 'Тренер' },
  { fullName: 'Мария Орлова', role: 'Тренер' },
  { fullName: 'Дмитрий Волков', role: 'Тренер Академии' },
] as const;

function moscowDate(base: Date, dayOffset: number, hour: number, minute = 0) {
  const d = new Date(base);
  d.setUTCDate(d.getUTCDate() + dayOffset);
  const asMoscow = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), hour - 3, minute, 0),
  );
  return asMoscow;
}

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(Station.name)
    private readonly stationModel: Model<StationDocument>,
    @InjectModel(Trainer.name)
    private readonly trainerModel: Model<TrainerDocument>,
    @InjectModel(TrialTraining.name)
    private readonly trainingModel: Model<TrialTrainingDocument>,
  ) {}

  async seed(force = false) {
    const existing = await this.trainingModel.countDocuments();
    if (existing > 0 && !force) {
      this.logger.log(`Seed skipped: ${existing} trainings already exist`);
      return { stations: 0, trainers: 0, trainings: 0, skipped: true };
    }

    await Promise.all([
      this.trainingModel.deleteMany({}),
      this.trainerModel.deleteMany({}),
      this.stationModel.deleteMany({}),
    ]);

    const stations = await this.stationModel.insertMany([...STATIONS]);
    const stationIds = stations.map((s) => s._id as Types.ObjectId);

    const trainers = await this.trainerModel.insertMany(
      TRAINERS.map((trainer, index) => ({
        ...trainer,
        stationIds: [
          stationIds[index % stationIds.length],
          stationIds[(index + 1) % stationIds.length],
        ],
      })),
    );

    const today = new Date();
    const slots: Array<{
      dayOffset: number;
      hour: number;
      stationIndex: number;
      trainerIndex: number;
      bookedCount: number;
      capacity: number;
      canceled?: boolean;
    }> = [
      { dayOffset: 0, hour: 10, stationIndex: 0, trainerIndex: 0, bookedCount: 0, capacity: 1 },
      { dayOffset: 0, hour: 12, stationIndex: 0, trainerIndex: 3, bookedCount: 1, capacity: 1 },
      { dayOffset: 0, hour: 18, stationIndex: 1, trainerIndex: 1, bookedCount: 0, capacity: 1 },
      { dayOffset: 1, hour: 9, stationIndex: 2, trainerIndex: 4, bookedCount: 0, capacity: 1 },
      { dayOffset: 1, hour: 11, stationIndex: 1, trainerIndex: 1, bookedCount: 0, capacity: 1 },
      { dayOffset: 1, hour: 17, stationIndex: 3, trainerIndex: 2, bookedCount: 0, capacity: 1 },
      { dayOffset: 1, hour: 19, stationIndex: 0, trainerIndex: 0, bookedCount: 0, capacity: 1 },
      { dayOffset: 2, hour: 10, stationIndex: 3, trainerIndex: 2, bookedCount: 0, capacity: 1 },
      { dayOffset: 2, hour: 14, stationIndex: 0, trainerIndex: 3, bookedCount: 0, capacity: 1 },
      { dayOffset: 2, hour: 20, stationIndex: 2, trainerIndex: 4, bookedCount: 1, capacity: 1 },
      { dayOffset: 3, hour: 11, stationIndex: 1, trainerIndex: 1, bookedCount: 0, capacity: 1 },
      { dayOffset: 3, hour: 16, stationIndex: 0, trainerIndex: 0, bookedCount: 0, capacity: 1 },
      { dayOffset: 4, hour: 10, stationIndex: 2, trainerIndex: 4, bookedCount: 0, capacity: 1 },
      { dayOffset: 4, hour: 13, stationIndex: 3, trainerIndex: 2, bookedCount: 0, capacity: 1 },
      { dayOffset: 4, hour: 19, stationIndex: 1, trainerIndex: 1, bookedCount: 0, capacity: 1 },
      { dayOffset: 5, hour: 12, stationIndex: 0, trainerIndex: 3, bookedCount: 0, capacity: 1 },
      { dayOffset: 5, hour: 15, stationIndex: 2, trainerIndex: 0, bookedCount: 0, capacity: 1 },
      { dayOffset: 6, hour: 11, stationIndex: 1, trainerIndex: 1, bookedCount: 0, capacity: 1 },
      { dayOffset: 6, hour: 17, stationIndex: 3, trainerIndex: 2, bookedCount: 0, capacity: 1 },
      {
        dayOffset: 7,
        hour: 10,
        stationIndex: 0,
        trainerIndex: 0,
        bookedCount: 0,
        capacity: 1,
        canceled: true,
      },
      { dayOffset: 8, hour: 18, stationIndex: 0, trainerIndex: 0, bookedCount: 0, capacity: 1 },
      { dayOffset: 9, hour: 12, stationIndex: 1, trainerIndex: 1, bookedCount: 0, capacity: 1 },
      { dayOffset: 10, hour: 16, stationIndex: 2, trainerIndex: 4, bookedCount: 0, capacity: 1 },
      { dayOffset: 11, hour: 10, stationIndex: 3, trainerIndex: 2, bookedCount: 0, capacity: 1 },
      { dayOffset: 12, hour: 19, stationIndex: 0, trainerIndex: 3, bookedCount: 0, capacity: 1 },
      { dayOffset: 13, hour: 11, stationIndex: 1, trainerIndex: 1, bookedCount: 0, capacity: 1 },
    ];

    const trainings = slots.map((slot) => {
      const startsAt = moscowDate(today, slot.dayOffset, slot.hour);
      const endsAt = new Date(startsAt.getTime() + 60 * 60 * 1000);
      const station = stations[slot.stationIndex];
      const isFull = slot.bookedCount >= slot.capacity;

      return {
        title: 'Первая пробная тренировка',
        direction: 'Первые пробные тренировки',
        status: slot.canceled ? 'CANCELED' : isFull ? 'FULL' : 'OPEN',
        stationId: station._id,
        trainerId: trainers[slot.trainerIndex]._id,
        startsAt,
        endsAt,
        capacity: slot.capacity,
        bookedCount: slot.bookedCount,
        priceRub: 5500,
        regularPriceRub: 10000,
        description:
          'Ознакомительная тренировка один на один с тренером — для тех, кто только хочет начать играть. Формат вводный: без глубокой отработки техники, с базовым знакомством с игрой, правилами и форматом занятий.',
        importantNotes: [
          'Приезжайте за 15 минут до начала, чтобы успеть переодеться.',
          'Ракетку и мячи выдаём на месте.',
          'Доступно по абонементу «Энергия 1» — 5 500 ₽ за первую тренировку вместо 10 000 ₽.',
        ],
        durationMinutes: 60,
        isPublic: true,
      };
    });

    await this.trainingModel.insertMany(trainings);

    this.logger.log(
      `Seeded ${stations.length} stations, ${trainers.length} trainers, ${trainings.length} trial trainings`,
    );

    return {
      stations: stations.length,
      trainers: trainers.length,
      trainings: trainings.length,
      skipped: false,
    };
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, Types } from 'mongoose';
import {
  applyMoscowDateRange,
  moscowDayEnd,
  moscowDayStart,
  toMoscowDateKey,
} from '../common/moscow-date';
import { QueryTrialTrainingsDto } from './dto/query-trial-trainings.dto';
import { mapTrialTraining } from './trial-training.mapper';
import {
  TrialTraining,
  TrialTrainingDocument,
} from './trial-training.schema';

@Injectable()
export class TrialTrainingsService {
  constructor(
    @InjectModel(TrialTraining.name)
    private readonly trainingModel: Model<TrialTrainingDocument>,
  ) {}

  async findAll(query: QueryTrialTrainingsDto) {
    const filter: FilterQuery<TrialTrainingDocument> = { isPublic: true };

    if (query.stationId) filter.stationId = query.stationId;
    if (query.trainerId) filter.trainerId = query.trainerId;
    if (query.status) filter.status = query.status;

    if (query.date) {
      filter.startsAt = {
        $gte: moscowDayStart(query.date),
        $lte: moscowDayEnd(query.date),
      };
    } else {
      applyMoscowDateRange(filter, query.from, query.to);
    }

    const docs = await this.trainingModel
      .find(filter)
      .populate('stationId')
      .populate('trainerId')
      .sort({ startsAt: 1 })
      .lean()
      .exec();

    return docs.map((doc) => mapTrialTraining(doc as never));
  }

  async findDates(from?: string, to?: string) {
    const filter: FilterQuery<TrialTrainingDocument> = {
      isPublic: true,
      status: { $ne: 'CANCELED' },
    };

    applyMoscowDateRange(filter, from, to);

    const docs = await this.trainingModel
      .find(filter)
      .select({ startsAt: 1 })
      .sort({ startsAt: 1 })
      .lean()
      .exec();

    const unique = new Set<string>();
    for (const doc of docs) {
      unique.add(toMoscowDateKey(new Date(doc.startsAt)));
    }

    return [...unique];
  }

  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Тренировка не найдена');
    }

    const doc = await this.trainingModel
      .findOne({ _id: id, isPublic: true })
      .populate('stationId')
      .populate('trainerId')
      .lean()
      .exec();

    if (!doc) {
      throw new NotFoundException('Тренировка не найдена');
    }

    return mapTrialTraining(doc as never);
  }
}

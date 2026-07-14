import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Trainer, TrainerDocument } from './trainer.schema';

@Injectable()
export class TrainersService {
  constructor(
    @InjectModel(Trainer.name)
    private readonly trainerModel: Model<TrainerDocument>,
  ) {}

  findAll() {
    return this.trainerModel.find().sort({ fullName: 1 }).lean().exec();
  }
}

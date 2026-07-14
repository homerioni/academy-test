import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Station, StationSchema } from '../stations/station.schema';
import { Trainer, TrainerSchema } from '../trainers/trainer.schema';
import {
  TrialTraining,
  TrialTrainingSchema,
} from '../trial-trainings/trial-training.schema';
import { SeedController } from './seed.controller';
import { SeedService } from './seed.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Station.name, schema: StationSchema },
      { name: Trainer.name, schema: TrainerSchema },
      { name: TrialTraining.name, schema: TrialTrainingSchema },
    ]),
  ],
  controllers: [SeedController],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}

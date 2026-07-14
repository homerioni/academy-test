import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  TrialTraining,
  TrialTrainingSchema,
} from './trial-training.schema';
import { TrialTrainingsController } from './trial-trainings.controller';
import { TrialTrainingsService } from './trial-trainings.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TrialTraining.name, schema: TrialTrainingSchema },
    ]),
  ],
  controllers: [TrialTrainingsController],
  providers: [TrialTrainingsService],
  exports: [TrialTrainingsService, MongooseModule],
})
export class TrialTrainingsModule {}

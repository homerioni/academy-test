import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type TrialTrainingStatus =
  | 'OPEN'
  | 'ALMOST_FULL'
  | 'FULL'
  | 'CANCELED';

export type TrialTrainingDocument = HydratedDocument<TrialTraining>;

@Schema({ collection: 'trial_trainings', timestamps: true })
export class TrialTraining {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true, default: 'Первая пробная тренировка' })
  direction!: string;

  @Prop({
    required: true,
    enum: ['OPEN', 'ALMOST_FULL', 'FULL', 'CANCELED'],
    default: 'OPEN',
  })
  status!: TrialTrainingStatus;

  @Prop({ type: Types.ObjectId, ref: 'Station', required: true })
  stationId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Trainer', required: true })
  trainerId!: Types.ObjectId;

  @Prop({ required: true })
  startsAt!: Date;

  @Prop({ required: true })
  endsAt!: Date;

  @Prop({ required: true, min: 1, default: 1 })
  capacity!: number;

  @Prop({ required: true, min: 0, default: 0 })
  bookedCount!: number;

  @Prop({ required: true, default: 5500 })
  priceRub!: number;

  @Prop({ default: 10000 })
  regularPriceRub?: number;

  @Prop({
    default:
      'Ознакомительная тренировка один на один с тренером — для тех, кто только хочет начать играть. Формат вводный: базовое знакомство с игрой, правилами и форматом занятий.',
  })
  description!: string;

  @Prop({
    type: [String],
    default: [
      'Приезжайте за 15 минут до начала, чтобы успеть переодеться.',
      'Ракетку и мячи выдаём на месте.',
    ],
  })
  importantNotes!: string[];

  @Prop({ default: 60 })
  durationMinutes!: number;

  @Prop({ default: true })
  isPublic!: boolean;
}

export const TrialTrainingSchema = SchemaFactory.createForClass(TrialTraining);

TrialTrainingSchema.index({ startsAt: 1, status: 1 });
TrialTrainingSchema.index({ stationId: 1, startsAt: 1 });
TrialTrainingSchema.index({ trainerId: 1, startsAt: 1 });

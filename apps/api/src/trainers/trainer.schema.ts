import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type TrainerDocument = HydratedDocument<Trainer>;

@Schema({ collection: 'trainers', timestamps: true })
export class Trainer {
  @Prop({ required: true })
  fullName!: string;

  @Prop()
  role?: string;

  @Prop({ type: [Types.ObjectId], ref: 'Station', default: [] })
  stationIds!: Types.ObjectId[];
}

export const TrainerSchema = SchemaFactory.createForClass(Trainer);

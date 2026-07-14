import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type StationDocument = HydratedDocument<Station>;

@Schema({ collection: 'stations', timestamps: true })
export class Station {
  @Prop({ required: true, unique: true })
  slug!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  city!: string;

  @Prop({ required: true })
  address!: string;

  @Prop()
  metro?: string;

  @Prop({ type: Object })
  mapPoint?: { lat: number; lng: number };
}

export const StationSchema = SchemaFactory.createForClass(Station);

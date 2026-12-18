import * as mongoose from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SeriesDocument = HydratedDocument<Series>;

@Schema({
  collection: 'series',
  toJSON: {
    virtuals: true,
    transform: (_, ret: Record<string, any>) => {
      ret.authorID = ret.authorID?.toString() ?? null;
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Series {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Author' })
  authorID: mongoose.Types.ObjectId;

  @Prop({ required: true, type: String })
  title: string;
}

export const SeriesSchema = SchemaFactory.createForClass(Series);

import * as mongoose from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ReadDateDocument = HydratedDocument<ReadDate>;

@Schema({
  collection: 'readDate',
  toJSON: {
    virtuals: true,
    transform: (_, ret: Record<string, any>) => {
      ret.bookID = ret.bookID?.toString() ?? null;
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class ReadDate {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Book' })
  bookID: mongoose.Types.ObjectId;

  @Prop({ required: true, type: Date })
  readEnd: Date;
}

export const ReadDateSchema = SchemaFactory.createForClass(ReadDate);

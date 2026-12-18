import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';
import { MediaType } from '../dto/media-type.enum.js';

export type AdditionalMediaDocument = HydratedDocument<AdditionalMedia>;

@Schema({
  collection: 'additionalMedia',
  toJSON: {
    virtuals: true,
    transform: (_, ret: any) => {
      ret.bookID = ret.bookID?.toString() ?? null;
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class AdditionalMedia {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Book' })
  bookID?: mongoose.Types.ObjectId;

  @Prop({
    type: String,
    enum: Object.values(MediaType),
    required: true,
  })
  type: MediaType;

  @Prop({ required: true })
  url: string;
}

export const AdditionalMediaSchema =
  SchemaFactory.createForClass(AdditionalMedia);

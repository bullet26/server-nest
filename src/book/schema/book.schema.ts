import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';
import { BookResponse } from '../types/book.types.js';

export type BookDocument = HydratedDocument<Book>;

@Schema({
  collection: 'books',
  toJSON: {
    virtuals: true,
    transform: (_, ret: any): BookResponse => {
      ret.authorID = ret.authorID?.toString() ?? null;
      ret.seriesID = ret.seriesID?.toString() ?? null;
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Book {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true })
  authorID: mongoose.Types.ObjectId;

  @Prop()
  bookCover?: string;

  @Prop()
  bookCoverThumbnail?: string;

  @Prop()
  description?: string;

  @Prop()
  notes?: string;

  @Prop()
  pages?: number;

  @Prop()
  rating?: number;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Series',
    default: null,
  })
  seriesID?: mongoose.Types.ObjectId | null;

  @Prop()
  seriesNumber?: number;

  @Prop({ required: true })
  title: string;
}

export const BookSchema = SchemaFactory.createForClass(Book);

import * as mongoose from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BookTagRelationsDocument = HydratedDocument<BookTagRelations>;

@Schema({
  collection: 'BookTagRelations',
  toJSON: {
    virtuals: true,
    transform: (_, ret: Record<string, any>) => {
      ret.bookID = ret.bookID?.toString() ?? null;
      ret.tagID = ret.tagID?.toString() ?? null;
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class BookTagRelations {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Book' })
  bookID?: mongoose.Types.ObjectId;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Tag' })
  tagID?: mongoose.Types.ObjectId;
}

export const BookTagRelationsSchema =
  SchemaFactory.createForClass(BookTagRelations);

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AuthorDocument = HydratedDocument<Author>;

@Schema({
  collection: 'authors',
  toJSON: {
    virtuals: true,
    transform: (_, ret: Record<string, any>) => {
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Author {
  @Prop({ required: true, type: String })
  name: string;

  @Prop({ type: String })
  surname?: string;

  @Prop({ type: String })
  transcriptionName?: string;

  @Prop({ type: String })
  portrait?: string;

  @Prop({ type: String })
  portraitThumbnail?: string;
}

export const AuthorSchema = SchemaFactory.createForClass(Author);

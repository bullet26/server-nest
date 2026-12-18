import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TagDocument = HydratedDocument<Tag>;

@Schema({
  collection: 'tags',
  toJSON: {
    virtuals: true,
    transform: (_, ret: Record<string, any>) => {
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Tag {
  @Prop({ required: true, type: String })
  tag: string;
}

export const TagSchema = SchemaFactory.createForClass(Tag);

import * as mongoose from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DescriptionPlotDocument = HydratedDocument<DescriptionPlot>;

@Schema({
  collection: 'descriptionPlot',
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
export class DescriptionPlot {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Book' })
  bookID?: mongoose.Types.ObjectId;

  @Prop({ type: String })
  plot?: string;
}

export const DescriptionPlotSchema =
  SchemaFactory.createForClass(DescriptionPlot);

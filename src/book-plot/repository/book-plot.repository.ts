import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  DescriptionPlot,
  DescriptionPlotDocument,
} from '../schema/description-plot.schema.js';
import { BookPlotInput } from '../dto/description-plot.input.js';

@Injectable()
export class BookPlotRepository {
  constructor(
    @InjectModel(DescriptionPlot.name)
    private bookPlotModel: Model<DescriptionPlotDocument>,
  ) {}

  private toDto(
    bookPlot: DescriptionPlotDocument | null,
  ): DescriptionPlot | null {
    if (!bookPlot) return null;
    return bookPlot.toJSON();
  }

  async create(data: BookPlotInput) {
    const bookPlot = await this.bookPlotModel.create(data);
    return this.toDto(bookPlot);
  }
}

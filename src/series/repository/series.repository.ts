import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Series, SeriesDocument } from '../schema/series.schema.js';

@Injectable()
export class SeriesRepository {
  constructor(
    @InjectModel(Series.name)
    private seriesModel: Model<SeriesDocument>,
  ) {}

  private toDto(book: SeriesDocument | null): Series | null {
    if (!book) return null;
    return book.toJSON();
  }

  async getSeriesByAuthorIds(authorIds: string[]) {
    const seriesDocs = await this.seriesModel
      .find({ authorID: { $in: authorIds } })
      .sort({ title: 1 });

    return seriesDocs
      .map((item) => this.toDto(item))
      .filter((item): item is Series => item !== null);
  }

  async getSeriesBatchByIds(ids: string[]) {
    const seriesDocs = await this.seriesModel.find({
      _id: { $in: ids },
    });

    return seriesDocs.map((item) => this.toDto(item));
  }
}

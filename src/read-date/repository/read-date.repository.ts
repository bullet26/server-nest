import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ReadDateDocument, ReadDate } from '../schema/read-date.schema.js';
import { mostReadBooksPipeline } from './pipelines/book-most-read.pipeline.js';
import { booksByYearPipeline } from './pipelines/book-by-year-statistic.pipeline.js';
import { booksByMonthPipeline } from './pipelines/book-by-month-statistic.pipeline.js';
import { ReadDateInput } from '../dto/read-date.input.js';

@Injectable()
export class ReadDateRepository {
  constructor(
    @InjectModel(ReadDate.name)
    private readDateModel: Model<ReadDateDocument>,
  ) {}

  private toDto(readDate: ReadDateDocument | null): ReadDate | null {
    if (!readDate) return null;
    return readDate.toJSON();
  }

  async getReadDatesByBookIds(bookIds: string[]) {
    const readDates = await this.readDateModel
      .find({ bookID: { $in: bookIds } })
      .sort({
        readEnd: -1,
      });
    return readDates
      .map((item) => this.toDto(item))
      .filter((item): item is ReadDate => item !== null);
  }

  async getMostReadBooks() {
    const booksStat = await this.readDateModel.aggregate(mostReadBooksPipeline);
    return booksStat;
  }

  async getReadStatistic({ label, year }: { label: string; year?: number }) {
    if (label === 'all') {
      const booksStat = await this.readDateModel.aggregate(booksByYearPipeline);
      return booksStat;
    }
    if (label === 'year' && !!year) {
      const booksStat = await this.readDateModel.aggregate(
        booksByMonthPipeline(year),
      );
      return booksStat;
    }
    return [];
  }

  async create(data: ReadDateInput) {
    const readDate = await this.readDateModel.create(data);
    return this.toDto(readDate);
  }
}

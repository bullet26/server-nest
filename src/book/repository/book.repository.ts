import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Book, BookDocument } from '../schema/book.schema.js';
import {
  generateFilterPipeline,
  generateSortStagePipeline,
} from './pipelines/book-filters.pipeline.js';
import {
  authorsByBooksCountPipeline,
  mostReadAuthorsPipeline,
} from './pipelines/book-statistic.pipeline.js';
import { BookCreateInput, BooksAggregateResult } from '../types/book.types.js';
import { BookFilters } from '../dto/args.dto.js';

@Injectable()
export class BookRepository {
  constructor(@InjectModel(Book.name) private bookModel: Model<BookDocument>) {}

  private toDto(book: BookDocument | null): Book | null {
    if (!book) return null;
    return book.toJSON();
  }

  async getById(id: string) {
    const bookDoc = await this.bookModel.findById(id).exec();
    return this.toDto(bookDoc);
  }

  async getBooksBatchByIds(ids: string[]) {
    const booksDocs = await this.bookModel.find({
      _id: { $in: ids },
    });
    return booksDocs.map((item) => this.toDto(item));
  }

  async getBooksWithFilter({ filter, sort, page, limit }: BookFilters) {
    const sortStage = generateSortStagePipeline(sort);
    const pipeline = generateFilterPipeline(sort, filter);

    const [result] = await this.bookModel.aggregate<BooksAggregateResult>([
      ...pipeline,
      {
        $facet: {
          books: [
            ...sortStage,
            { $skip: (page - 1) * limit },
            { $limit: limit },
          ],
          totalCount: [{ $count: 'count' }],
        },
      },
    ]);

    const totalCount = result.totalCount[0]?.count || 0;

    const books = result.books.map(({ _id, __v, ...rest }) => ({
      id: _id.toString(),
      ...rest,
    }));

    return { books, totalCount };
  }

  async findBooksByTitle(title: string | RegExp) {
    const booksDocs = await this.bookModel.find({ title }).limit(15);
    return booksDocs.map((item) => this.toDto(item));
  }

  async getBooksByAuthorIds(authorIds: string[]) {
    const booksDocs = await this.bookModel
      .find({ authorID: { $in: authorIds } })
      .sort({ title: 1 });

    return booksDocs.map((item) => this.toDto(item));
  }

  async getBooksWithoutSeriesByAuthorIds(authorIds: string[]) {
    const booksDocs = await this.bookModel
      .find({
        $and: [{ authorID: { $in: authorIds } }, { seriesID: null }],
      })
      .sort({ title: 1 });

    return booksDocs
      .map((item) => this.toDto(item))
      .filter((book): book is Book => book !== null);
  }

  async getBooksBySeriesIds(seriesIds: string[]) {
    const booksDocs = await this.bookModel
      .find({ seriesID: { $in: seriesIds } })
      .sort({
        seriesNumber: 1,
      });

    return booksDocs
      .map((item) => this.toDto(item))
      .filter((book): book is Book => book !== null);
  }

  async getMostReadAuthors() {
    const authorsStat = await this.bookModel.aggregate(mostReadAuthorsPipeline);

    return authorsStat;
  }

  async getAllAuthorsByBooksCount({
    limit,
    page,
  }: {
    limit: number;
    page: number;
  }) {
    const pipeline = authorsByBooksCountPipeline(page, limit);
    const [result] = await this.bookModel.aggregate(pipeline);

    const authors = result.authors;
    const totalCount = result.totalCount[0]?.count || 0;

    return {
      authors,
      totalCount,
    };
  }

  async create(data: BookCreateInput) {
    const { seriesID, ...rest } = data;

    const bookDoc = await this.bookModel.create({
      ...rest,
      seriesID: seriesID ?? undefined,
    });
    return this.toDto(bookDoc);
  }
}

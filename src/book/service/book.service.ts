import { Injectable, NotFoundException } from '@nestjs/common';
import { BookRepository } from '../repository/book.repository.js';
import { mapOneToMany, mapOneToOne } from '../../utils/mappers.js';
import { BookInput } from '../dto/book.input.dto.js';
import { ReadDateService } from '../../read-date/service/read-date.service.js';
import { BookPlotService } from '../../book-plot/service/book-plot.service.js';
import { BookFilters } from '../dto/args.dto.js';

@Injectable()
export class BookService {
  constructor(
    private readonly bookRepository: BookRepository,
    private readonly readDateService: ReadDateService,
    private readonly bookPlotService: BookPlotService,
  ) {}

  async getById(id: string) {
    return this.bookRepository.getById(id);
  }

  async getByIdOrThrow(id: string) {
    const book = await this.bookRepository.getById(id);
    if (!book) throw new NotFoundException(`Book with id ${id} not found`);
    return book;
  }

  async getBooksWithFilter(args: BookFilters) {
    return this.bookRepository.getBooksWithFilter(args);
  }

  async getBooksWithoutSeriesByAuthorIds(authorIds: string[]) {
    const books =
      await this.bookRepository.getBooksWithoutSeriesByAuthorIds(authorIds);
    return mapOneToMany(books, authorIds, (book) => book.authorID.toString());
  }

  async getBooksBatchByIds(ids: string[]) {
    const books = await this.bookRepository.getBooksBatchByIds(ids);
    return mapOneToOne(books, ids);
  }

  async getBooksBySeriesIds(seriesIds: string[]) {
    const books = await this.bookRepository.getBooksBySeriesIds(seriesIds);
    return mapOneToMany(books, seriesIds, (item) => item.seriesID!.toString());
  }

  async getAllAuthorsByBooksCount({
    limit,
    page,
  }: {
    limit: number;
    page: number;
  }) {
    return this.bookRepository.getAllAuthorsByBooksCount({ limit, page });
  }

  async addBook(input: BookInput) {
    const { plot, readEnd, ...data } = input;

    const book = await this.bookRepository.create(data);

    if ('readEnd' in input && readEnd) {
      await this.readDateService.addReadDate({
        bookID: book.id,
        readEnd: readEnd,
      });
    }

    if ('plot' in input && plot) {
      await this.bookPlotService.addBookPlot({
        bookID: book.id,
        plot: plot,
      });
    }
  }
}

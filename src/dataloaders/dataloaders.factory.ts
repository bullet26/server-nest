import { Injectable } from '@nestjs/common';
import DataLoader from 'dataloader';
import { BookService } from '../book/service/book.service.js';
import { AuthorService } from '../author/service/author.service.js';
import { Author } from '../author/dto/author.dto.js';
import { Book } from '../book/dto/book.dto.js';
import { AllMediaForItem } from '../media/dto/additional-media.dto.js';
import { ReadDate } from '../read-date/dto/read-date.dto.js';
import { Series } from '../series/dto/series.dto.js';
import { Tags } from '../tag/dto/tag.dto.js';

export interface GraphQLDataLoaders {
  authorBooksLoader: DataLoader<string, Book[]>;
  authorSeriesLoader: DataLoader<string, Series[]>;
  authorBooksWithoutSeriesLoader: DataLoader<string, Book[]>;

  bookAuthorLoader: DataLoader<string, Author>;
  bookReadDateLoader: DataLoader<string, ReadDate[]>;
  bookAdditionalMediaLoader: DataLoader<string, AllMediaForItem>;
  bookIsAdditionalMediaExistLoader: DataLoader<string, boolean>;
  bookSeriesLoader: DataLoader<string, Series | null>;
  bookTagsLoader: DataLoader<string, Tags[]>;

  readDateBookLoader: DataLoader<string, Book>;

  seriesBooksLoader: DataLoader<string, Book[]>;
}

@Injectable()
export class DataLoadersFactory {
  constructor(
    private readonly bookService: BookService,
    private readonly authorsService: AuthorService,
  ) {}

  createLoaders(): GraphQLDataLoaders {
    return {
      // bookAuthorLoader: new DataLoader<string, Author | null>((ids) =>
      //   this.authorsService.getAuthorsBatchByIds(ids),
      // ),
      // bookSeriesLoader: new DataLoader<string, Series | null>((ids) =>
      //   this.seriesService.getSeriesBatchByIds(ids),
      // ),
      // bookReadDateLoader: new DataLoader<string, ReadDate[]>((ids) =>
      //   this.readDatesService.getReadDatesBatchByBookIds(ids),
      // ),
      // bookTagsLoader: new DataLoader<string, Tags[]>((ids) =>
      //   this.tagsService.getTagsBatchByBookIds(ids),
      // ),
      // bookAdditionalMediaLoader: new DataLoader<string, AllMediaForItem>(
      //   (ids) => this.mediaService.getGroupedMediaBatchByBookIds(ids),
      // ),
      // bookIsAdditionalMediaExistLoader: new DataLoader<string, boolean>((ids) =>
      //   this.mediaService.getMediaExistsBatchByBookIds(ids),
      // ),
    };
  }
}

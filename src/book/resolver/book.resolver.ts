import {
  Args,
  Context,
  Mutation,
  Parent,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';
import { BookService } from '../service/book.service.js';
import { Book, BooksResponse } from '../dto/book.dto.js';
import { BookInput } from '../dto/book.input.dto.js';
import type { GraphQLDataLoaders } from '../../dataloaders/dataloaders.factory.js';
import { ReadDate } from '../../read-date/dto/read-date.dto.js';
import { Series } from '../../series/dto/series.dto.js';
import { Tags } from '../../tag/dto/tag.dto.js';
import { Author } from '../../author/dto/author.dto.js';
import { AllMediaForItem } from '../../media/dto/additional-media.dto.js';
import { MongoIdArg } from '../../common/dto/args.dto.js';
import { BookFilters } from '../dto/args.dto.js';

@Resolver(() => Book)
export class BookResolver {
  constructor(private readonly bookService: BookService) {}

  @Query(() => BooksResponse, { description: 'Get a list of books' })
  getBooks(@Args() args: BookFilters) {
    return this.bookService.getBooksWithFilter(args);
  }

  @Query(() => Book, { nullable: true, description: 'Get one book by id' })
  getOneBook(@Args() { id }: MongoIdArg) {
    return this.bookService.getByIdOrThrow(id);
  }

  @Mutation(() => Book, { description: 'Add book' })
  async addBook(
    @Args('input', { type: () => BookInput }) input: BookInput,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    const book = await this.bookService.addBook(input);

    loaders.authorBooksLoader.clear(input.authorID);

    if (input.seriesID) {
      loaders.seriesBooksLoader.clear(input.seriesID);
    } else {
      loaders.authorBooksWithoutSeriesLoader.clear(input.authorID);
    }

    return book;
  }

  @ResolveField(() => Author)
  author(
    @Parent() book: Book,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.bookAuthorLoader.load(book.authorID);
  }

  @ResolveField(() => [ReadDate])
  readDate(
    @Parent() book: Book,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.bookReadDateLoader.load(book.id);
  }

  @ResolveField(() => AllMediaForItem, { nullable: true })
  additionalMedia(
    @Parent() book: Book,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.bookAdditionalMediaLoader.load(book.id);
  }

  @ResolveField(() => Boolean)
  isAdditionalMediaExist(
    @Parent() book: Book,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.bookIsAdditionalMediaExistLoader.load(book.id);
  }

  @ResolveField(() => Series, { nullable: true })
  series(
    @Parent() book: Book,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    if (!book.seriesID) return null;
    return loaders.bookSeriesLoader.load(book.seriesID);
  }

  @ResolveField(() => [Tags])
  tags(@Parent() book: Book, @Context('loaders') loaders: GraphQLDataLoaders) {
    return loaders.bookTagsLoader.load(book.id);
  }
}

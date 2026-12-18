import {
  Args,
  Context,
  ID,
  Int,
  Mutation,
  Parent,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';
import { type GraphQLDataLoaders } from '../../dataloaders/dataloaders.factory.js';
import {
  Author,
  AuthorResponse,
  AuthorMostReadResponse,
} from '../dto/author.dto.js';
import { AuthorInput } from '../dto/author.input.js';
import { AuthorService } from '../service/author.service.js';
import { Series } from '../../series/dto/series.dto.js';
import { Book } from '../../book/dto/book.dto.js';
import { MongoIdArg, PaginationArgs } from '../../common/dto/args.dto.js';

@Resolver(() => Author)
export class AuthorResolver {
  constructor(private readonly authorsService: AuthorService) {}

  @Query(() => AuthorResponse, { description: 'Get a list of authors' })
  getAllAuthors(@Args() pagination: PaginationArgs) {
    return this.authorsService.getAllAuthors(pagination);
  }

  @Query(() => AuthorMostReadResponse, {
    description: 'Get a list of authors sorted by books count',
  })
  getAllAuthorsByBooksCount(@Args() pagination: PaginationArgs) {
    return this.authorsService.getAllAuthorsByBooksCount(pagination);
  }

  @Query(() => Author, { nullable: true, description: 'Get one author by id' })
  getOneAuthor(@Args() { id }: MongoIdArg) {
    return this.authorsService.getOneAuthor(id);
  }

  @Mutation(() => Author, { description: 'Add author' })
  createAuthor(@Args('input', { type: () => AuthorInput }) input: AuthorInput) {
    return this.authorsService.createAuthor(input);
  }

  @ResolveField(() => [Book])
  books(
    @Parent() author: Author,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.authorBooksLoader.load(author.id);
  }

  @ResolveField(() => [Series])
  series(
    @Parent() author: Author,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.authorSeriesLoader.load(author.id);
  }

  @ResolveField(() => [Book])
  booksWithoutSeries(
    @Parent() author: Author,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.authorBooksWithoutSeriesLoader.load(author.id);
  }
}

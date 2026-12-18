import { Args, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Author } from '../../author/dto/author.dto.js';
import { Book } from '../../book/dto/book.dto.js';
import { SearchResultUnion } from '../search-result.union.js';
import { SearchService } from '../service/search.service.js';

// Replace with your real @ObjectType() class
@ObjectType()
class Series {}

@Resolver()
export class SearchResolver {
  constructor(private readonly searchService: SearchService) {}

  @Query(() => [SearchResultUnion], {
    description: 'Search across books and authors',
  })
  search(@Args('searchString', { type: () => String }) searchString: string) {
    return this.searchService.search(searchString);
  }

  @Query(() => [Author], { description: 'Search in authors' })
  searchInAuthors(
    @Args('searchString', { type: () => String }) searchString: string,
  ) {
    return this.searchService.searchInAuthors(searchString);
  }

  @Query(() => [Series], { description: 'Search in series' })
  searchInSeries(
    @Args('searchString', { type: () => String }) searchString: string,
  ) {
    return this.searchService.searchInSeries(searchString);
  }

  @Query(() => [Book], { description: 'Search in books' })
  searchInBooks(
    @Args('searchString', { type: () => String }) searchString: string,
  ) {
    return this.searchService.searchInBooks(searchString);
  }
}

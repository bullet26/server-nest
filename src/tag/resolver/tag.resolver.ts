import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Tags } from '../dto/tag.dto.js';
import { BookTagRelationsInput } from '../dto/book-tag-relations.input.js';
import { TagService } from '../service/tag.service.js';
import { Book } from '../../book/dto/book.dto.js';
import type { GraphQLDataLoaders } from '../../dataloaders/dataloaders.factory.js';

@Resolver(() => Tags)
export class TagResolver {
  constructor(private readonly tagsService: TagService) {}

  @Query(() => [Tags], { description: 'Get all tags' })
  getAllTags() {
    return this.tagsService.getAllTags();
  }

  @Mutation(() => Book, { description: 'link Book with Tag' })
  async linkBookWithTag(
    @Args('input', { type: () => BookTagRelationsInput })
    input: BookTagRelationsInput,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    const book = await this.tagsService.linkBookWithTag(input);

    loaders.bookTagsLoader.clear(input.bookID);

    return book;
  }
}

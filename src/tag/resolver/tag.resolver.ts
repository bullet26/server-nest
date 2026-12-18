import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Tags } from '../dto/tag.dto.js';
import { BookTagRelationsInput } from '../dto/book-tag-relations.input.js';
import { TagService } from '../service/tag.service.js';
import { Book } from '../../book/dto/book.dto.js';

@Resolver(() => Tags)
export class TagResolver {
  constructor(private readonly tagsService: TagService) {}

  @Query(() => [Tags], { description: 'Get all tags' })
  getAllTags() {
    return this.tagsService.getAllTags();
  }

  @Mutation(() => Book, { description: 'link Book with Tag' })
  linkBookWithTag(
    @Args('input', { type: () => BookTagRelationsInput })
    input: BookTagRelationsInput,
  ) {
    return this.tagsService.linkBookWithTag(input);
  }
}

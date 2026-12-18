import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { MediaService } from '../service/media.service.js';
import { AdditionalMediaType } from '../dto/additional-media.dto.js';
import { Book } from '../../book/schema/book.schema.js';
import { type GraphQLDataLoaders } from '../../dataloaders/dataloaders.factory.js';
import { AddAdditionalMediaArgs } from '../dto/args.dto.js';

@Resolver(() => AdditionalMediaType)
export class MediaResolver {
  constructor(private readonly mediaService: MediaService) {}

  @Mutation(() => Book, { description: 'Add image or video for book' })
  async addAdditionalMedia(
    @Args() { input }: AddAdditionalMediaArgs,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    const book = await this.mediaService.createMany(input);

    const uniqueBookIds = [...new Set(input.map((item) => item.bookID))];
    for (const id of uniqueBookIds) {
      loaders.bookAdditionalMediaLoader.clear(id);
      loaders.bookIsAdditionalMediaExistLoader.clear(id);
    }

    return book;
  }
}

import {
  Args,
  Context,
  Mutation,
  Parent,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';
import { Book } from '../../book/dto/book.dto.js';
import type { GraphQLDataLoaders } from '../../dataloaders/dataloaders.factory.js';
import { ReadDateInput } from '../dto/read-date.input.js';
import { ReadDate } from '../schema/read-date.schema.js';
import { ReadDateService } from '../service/read-date.service.js';

@Resolver(() => ReadDate)
export class ReadDateResolver {
  constructor(private readonly readDateService: ReadDateService) {}

  @Mutation(() => ReadDate, { description: 'Add new date for reread book' })
  async addReadDate(
    @Args('input', { type: () => ReadDateInput }) input: ReadDateInput,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    const readDate = await this.readDateService.addReadDate(input);

    loaders.bookReadDateLoader.clear(input.bookID);

    return readDate;
  }

  @ResolveField(() => Book)
  books(
    @Parent() readDate: ReadDate,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.readDateBookLoader.load(readDate.bookID);
  }
}

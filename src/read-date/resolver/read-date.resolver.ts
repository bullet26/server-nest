import {
  Args,
  Context,
  Mutation,
  Parent,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';
import { Book } from '../../book/dto/book.dto.js';
import { type GraphQLDataLoaders } from '../../dataloaders/dataloaders.factory.js';
import { ReadDateInput } from '../dto/read-date.input.js';
import { ReadDate } from '../schema/read-date.schema.js';
import { ReadDateService } from '../service/read-date.service.js';

@Resolver(() => ReadDate)
export class ReadDateResolver {
  constructor(private readonly readDateService: ReadDateService) {}

  @Mutation(() => ReadDate, { description: 'Add new date for reread book' })
  addReadDate(
    @Args('input', { type: () => ReadDateInput }) input: ReadDateInput,
  ) {
    return this.readDateService.addReadDate(input);
  }

  @ResolveField(() => Book)
  books(
    @Parent() readDate: ReadDate,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.readDateBookLoader.load(readDate.bookID);
  }
}

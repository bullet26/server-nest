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
import { SerieInput } from '../dto/serie.input.js';
import { Series } from '../dto/series.dto.js';
import { SeriesService } from '../service/series.service.js';

@Resolver(() => Series)
export class SeriesResolver {
  constructor(private readonly seriesService: SeriesService) {}

  @Mutation(() => Series, { description: 'Add serie' })
  async createSerie(
    @Args('input', { type: () => SerieInput }) input: SerieInput,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    const serie = await this.seriesService.createSerie(input);

    loaders.authorSeriesLoader.clear(input.authorID);

    return serie;
  }

  @ResolveField(() => [Book])
  booksInSeries(
    @Parent() series: Series,
    @Context('loaders') loaders: GraphQLDataLoaders,
  ) {
    return loaders.seriesBooksLoader.load(series.id);
  }
}

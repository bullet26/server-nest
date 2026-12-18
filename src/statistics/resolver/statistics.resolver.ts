import { Args, Int, Query, Resolver } from '@nestjs/graphql';
import {
  AuthorsStatisticResponse,
  BooksStatisticResponse,
  Statistic,
} from '../dto/statistics.dto.js';
import { StatisticsService } from '../service/statistics.service.js';

@Resolver()
export class StatisticsResolver {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Query(() => [BooksStatisticResponse], {
    description: 'Get a list of books, which were read more times than others',
  })
  getMostReadBooks() {
    return this.statisticsService.getMostReadBooks();
  }

  @Query(() => [AuthorsStatisticResponse], {
    description:
      'Get a list of authors, which were read more times than others',
  })
  getMostReadAuthors() {
    return this.statisticsService.getMostReadAuthors();
  }

  @Query(() => [Statistic], {
    description: 'Get read statistic per months, years',
  })
  getReadStatistic(
    @Args('label', { type: () => String }) label: string,
    @Args('year', { type: () => Int, nullable: true }) year?: number,
  ) {
    return this.statisticsService.getReadStatistic({ year, label });
  }
}

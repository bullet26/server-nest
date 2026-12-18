import { Injectable } from '@nestjs/common';
import { SeriesRepository } from '../repository/series.repository.js';
import { mapOneToMany, mapOneToOne } from '../../utils/mappers.js';

@Injectable()
export class SeriesService {
  constructor(private readonly seriesRepository: SeriesRepository) {}

  async getSeriesByAuthorIds(authorIds: string[]) {
    const series = await this.seriesRepository.getSeriesByAuthorIds(authorIds);
    return mapOneToMany(series, authorIds, (serie) =>
      serie.authorID.toString(),
    );
  }

  async getSeriesBatchByIds(ids: string[]) {
    const series = await this.seriesRepository.getSeriesBatchByIds(ids);
    return mapOneToOne(series, ids);
  }
}

import { Module } from '@nestjs/common';
import { SeriesService } from './service/series.service.js';
import { SeriesResolver } from './resolver/series.resolver.js';
import { SeriesRepository } from './repository/series.repository.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Series, SeriesSchema } from './schema/series.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Series.name, schema: SeriesSchema }]),
  ],
  exports: [SeriesService],
  providers: [SeriesResolver, SeriesService, SeriesRepository],
})
export class SeriesModule {}

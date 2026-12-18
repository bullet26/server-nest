import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { DataLoadersFactory } from '../dataloaders/dataloaders.factory.js';
import { DataLoaderModule } from '../dataloaders/dataloaders.module.js';
import { CommonModule } from '../common/common.module.js';
import { BookModule } from '../book/book.module.js';
import { AuthorModule } from '../author/author.module.js';
import { BookPlotModule } from '../book-plot/book-plot.module.js';
import { MediaModule } from '../media/media.module.js';
import { ReadDateModule } from '../read-date/read-date.module.js';
import { SearchModule } from '../search/search.module.js';
import { SeriesModule } from '../series/series.module.js';
import { StatisticsModule } from '../statistics/statistics.module.js';
import { TagModule } from '../tag/tag.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'server-nest',
    }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('DB_URL') ?? '',
      }),
    }),

    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      imports: [DataLoaderModule],
      inject: [ConfigService, DataLoadersFactory],
      useFactory: (
        configService: ConfigService,
        loadersFactory: DataLoadersFactory,
      ) => ({
        graphiql: configService.get<string>('APP_MODE') === 'development',
        autoSchemaFile: join(process.cwd(), 'src/generated/schema.gql'),
        context: () => ({
          loaders: loadersFactory.createLoaders(),
        }),
        sortSchema: true,
      }),
    }),
    CommonModule,
    AuthorModule,
    BookModule,
    BookPlotModule,
    MediaModule,
    ReadDateModule,
    SearchModule,
    SeriesModule,
    StatisticsModule,
    TagModule,
  ],
})
export class AppModule {}

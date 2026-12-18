import { Module } from '@nestjs/common';
import { ReadDateRepository } from './repository/read-date.repository.js';
import { ReadDateResolver } from './resolver/read-date.resolver.js';
import { ReadDateService } from './service/read-date.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { CommonModule } from '../common/common.module.js';
import { ReadDate, ReadDateSchema } from './schema/read-date.schema.js';

@Module({
  imports: [
    CommonModule,
    MongooseModule.forFeature([
      { name: ReadDate.name, schema: ReadDateSchema },
    ]),
  ],
  exports: [ReadDateService],
  providers: [ReadDateResolver, ReadDateService, ReadDateRepository],
})
export class ReadDateModule {}

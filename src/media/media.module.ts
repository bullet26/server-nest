import { Module } from '@nestjs/common';
import { MediaService } from './service/media.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { MediaResolver } from './resolver/media.resolver.js';
import {
  AdditionalMedia,
  AdditionalMediaSchema,
} from './schema/additional-media.schema.js';
import { MediaRepository } from './repository/media..repository.js';
import { BookModule } from '../book/book.module.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AdditionalMedia.name, schema: AdditionalMediaSchema },
    ]),
    BookModule,
  ],
  providers: [MediaResolver, MediaService, MediaRepository],
})
export class MediaModule {}

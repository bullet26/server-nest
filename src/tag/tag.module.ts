import { Module } from '@nestjs/common';
import { TagService } from './service/tag.service.js';
import { TagResolver } from './resolver/tag.resolver.js';
import { TagRepository } from './repository/tag.repository.js';
import { MongooseModule } from '@nestjs/mongoose';
import {
  BookTagRelations,
  BookTagRelationsSchema,
} from './schema/book-tag-relations.schema.js';
import { Tag, TagSchema } from './schema/tag.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Tag.name, schema: TagSchema },
      {
        name: BookTagRelations.name,
        schema: BookTagRelationsSchema,
      },
    ]),
  ],
  exports: [TagService],
  providers: [TagResolver, TagService, TagRepository],
})
export class TagModule {}

import { Module } from '@nestjs/common';
import { AuthorService } from './service/author.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Author, AuthorSchema } from './schema/author.schema.js';
import { AuthorResolver } from './resolver/author.resolver.js';
import { AuthorRepository } from './repository/author.repository.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Author.name, schema: AuthorSchema }]),
  ],
  exports: [AuthorService],
  providers: [AuthorResolver, AuthorService, AuthorRepository],
})
export class AuthorModule {}

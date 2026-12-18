import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorRepository } from '../repository/author.repository.js';
import { mapOneToOne } from '../../utils/mappers.js';
import { AuthorInput } from '../dto/author.input.js';

@Injectable()
export class AuthorService {
  constructor(private readonly authorRepository: AuthorRepository) {}

  async getById(id: string) {
    return this.authorRepository.getById(id);
  }

  async getByIdOrThrow(id: string) {
    const author = await this.authorRepository.getById(id);
    if (!author) throw new NotFoundException(`Author with id ${id} not found`);
    return author;
  }

  async getAuthorsBatchByIds(ids: string[]) {
    const authors = await this.authorRepository.getAuthorsBatchByIds(ids);
    return mapOneToOne(authors, ids);
  }

  async create(data: AuthorInput) {
    return this.authorRepository.create(data);
  }
}

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthorDocument, Author } from '../schema/author.schema.js';
import { AuthorInput } from '../dto/author.input.js';

@Injectable()
export class AuthorRepository {
  constructor(
    @InjectModel(Author.name) private authorModel: Model<AuthorDocument>,
  ) {}

  private toDto(author: AuthorDocument | null): Author | null {
    if (!author) return null;
    return author.toJSON();
  }

  async getById(id: string) {
    const authorDoc = await this.authorModel.findById(id).exec();
    return this.toDto(authorDoc);
  }

  async getAuthorsBatchByIds(ids: string[]) {
    const authorsDocs = await this.authorModel.find({
      _id: { $in: ids },
    });
    return authorsDocs.map((item) => this.toDto(item));
  }

  async getAll({ limit, page }: { limit: number; page: number }) {
    const totalCount = await this.authorModel.countDocuments({});
    const authorsDocs = await this.authorModel
      .find({})
      .sort({ surname: 1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const authors = authorsDocs.map((item) => this.toDto(item));
    return { authors, totalCount };
  }

  async create(data: AuthorInput) {
    const authorDoc = await this.authorModel.create(data);
    return this.toDto(authorDoc);
  }
}

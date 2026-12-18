import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tag, TagDocument } from '../schema/tag.schema.js';
import { BookTagRelations, Tags } from '../dto/tag.dto.js';
import { BookTagRelationsDocument } from '../schema/book-tag-relations.schema.js';

@Injectable()
export class TagRepository {
  constructor(
    @InjectModel(Tag.name)
    private tagModel: Model<TagDocument>,
    @InjectModel(BookTagRelations.name)
    private bookTagModel: Model<BookTagRelationsDocument>,
  ) {}

  private toDto(tag: TagDocument): Tag;
  private toDto(tag: BookTagRelationsDocument): BookTagRelations;
  private toDto(tag: null): null;
  private toDto(
    tag: TagDocument | BookTagRelationsDocument | null,
  ): Tag | BookTagRelations | null {
    if (!tag) return null;
    return tag.toJSON() as unknown as Tag | BookTagRelations;
  }

  async getTagsRelationsByBookIds(bookIds: string[]) {
    const tagsDocs = await this.bookTagModel.find({
      bookID: { $in: bookIds },
    });

    return tagsDocs.map((item) => this.toDto(item));
  }

  async getTagsBatchByIds(ids: string[]) {
    const tagsDocs = await this.tagModel
      .find({ _id: { $in: ids } })
      .sort({ tag: 1 });

    return tagsDocs.map((item) => this.toDto(item));
  }
}

import { Injectable } from '@nestjs/common';
import { TagRepository } from '../repository/tag.repository.js';
import { Tag } from '../schema/tag.schema.js';

@Injectable()
export class TagService {
  constructor(private readonly tagRepository: TagRepository) {}

  async getTagsByBookIds(bookIds: string[]) {
    const tagsForBookObj =
      await this.tagRepository.getTagsRelationsByBookIds(bookIds);
    const tagsForBookIds = tagsForBookObj.map((item) => item.tagID);

    const tags = await this.tagRepository.getTagsBatchByIds(tagsForBookIds);

    const tagMap = new Map(tags.map((tag) => [tag.id, tag]));

    const bookToTagsMap = new Map<string, Tag[]>();

    for (const relation of tagsForBookObj) {
      const tag = tagMap.get(relation.tagID);
      if (!tag) continue;

      const bookIdStr = relation.bookID.toString();
      if (!bookToTagsMap.has(bookIdStr)) {
        bookToTagsMap.set(bookIdStr, []);
      }
      bookToTagsMap.get(bookIdStr)!.push(tag);
    }

    return bookIds.map((id) => bookToTagsMap.get(id) || []);
  }
}

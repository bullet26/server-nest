import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import {
  AdditionalMedia,
  AdditionalMediaDocument,
} from '../schema/additional-media.schema.js';
import { AdditionalMediaInput } from '../dto/additional-media.input.js';
import { AdditionalMediaType } from '../dto/additional-media.dto.js';
import { generateMediaByBookPipeline } from './pipelines/media-by-book.pipeline.js';

@Injectable()
export class MediaRepository {
  constructor(
    @InjectModel(AdditionalMedia.name)
    private mediaModel: Model<AdditionalMediaDocument>,
  ) {}

  private toDto(media: AdditionalMediaDocument | null) {
    if (!media) return null;
    return media.toJSON<AdditionalMediaType>();
  }

  async createMany(media: AdditionalMediaInput[]) {
    const docsToInsert = media.map((item) => ({
      ...item,
      bookID: new mongoose.Types.ObjectId(item.bookID),
    }));

    const mediaDocs = await this.mediaModel.insertMany(docsToInsert);
    return mediaDocs.map((doc) => this.toDto(doc));
  }

  async isBookHasMedia(bookIds: string[]) {
    const media = await this.mediaModel
      .find({
        bookID: { $in: bookIds },
      })
      .distinct('bookID');
    return media.map((id) => id.toString());
  }

  async findByBookIds(bookIds: string[]) {
    const ids = bookIds.map((id) => new mongoose.Types.ObjectId(id));

    return this.mediaModel.aggregate(generateMediaByBookPipeline(ids));
  }
}

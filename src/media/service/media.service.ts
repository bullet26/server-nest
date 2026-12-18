import { BadRequestException, Injectable } from '@nestjs/common';
import { MediaRepository } from '../repository/media..repository.js';
import { BookService } from '../../book/service/book.service.js';
import { AdditionalMediaInput } from '../dto/additional-media.input.js';

@Injectable()
export class MediaService {
  constructor(
    private readonly mediaRepository: MediaRepository,
    private readonly bookService: BookService,
  ) {}

  async isBookHasMedia(bookIds: string[]) {
    const mediaBookIds = await this.mediaRepository.isBookHasMedia(bookIds);
    const mediaSet = new Set(mediaBookIds);
    return bookIds.map((id) => mediaSet.has(id));
  }

  async createMany(input: AdditionalMediaInput[]) {
    const bookId = input[0].bookID;
    const book = await this.bookService.getByIdOrThrow(bookId);

    await this.mediaRepository.createMany(input);

    return book;
  }
}

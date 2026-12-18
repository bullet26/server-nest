import { Injectable } from '@nestjs/common';
import { ReadDateRepository } from '../repository/read-date.repository.js';
import { mapOneToMany } from '../../utils/mappers.js';
import { ReadDateInput } from '../dto/read-date.input.js';

@Injectable()
export class ReadDateService {
  constructor(private readonly readDateRepository: ReadDateRepository) {}

  async getReadDatesByBookIds(bookIds: string[]) {
    const readDates =
      await this.readDateRepository.getReadDatesByBookIds(bookIds);

    return mapOneToMany(readDates, bookIds, (item) => item.bookID.toString());
  }

  async getMostReadBooks() {
    return this.readDateRepository.getMostReadBooks();
  }

  async getReadStatistic({ label, year }: { label: string; year?: number }) {
    return this.readDateRepository.getReadStatistic({ label, year });
  }

  async addReadDate(data: ReadDateInput) {
    return this.readDateRepository.create(data);
  }
}

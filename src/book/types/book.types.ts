import mongoose from 'mongoose';
import { Book } from '../schema/book.schema.js';
import { BookInput } from '../dto/book.input.dto.js';

export interface BooksAggregateResult {
  books: (Partial<Omit<Book, '_id' | '__v'>> & {
    _id: mongoose.Types.ObjectId;
    __v?: number;
  })[];
  totalCount: { count: number }[];
}

export type BookResponse = Omit<Book, '_id' | '__v'> & {
  id: string;
};

export interface BookCreateInput extends Omit<BookInput, 'readEnd' | 'plot'> {}

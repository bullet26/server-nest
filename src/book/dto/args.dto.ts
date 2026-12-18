import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, IsEnum, ValidateNested } from 'class-validator';
import { PaginationArgs } from '../../common/dto/args.dto.js';
import { Type } from 'class-transformer';
import { BookSortBy } from './book-sort-by.enum.js';
import { BookFilterInput } from './book.input.dto.js';

@ArgsType()
export class BookFilters extends PaginationArgs {
  @Field(() => BookFilterInput, { nullable: true })
  @IsOptional()
  @ValidateNested()
  @Type(() => BookFilterInput)
  filter?: BookFilterInput;

  @Field(() => BookSortBy, { defaultValue: BookSortBy.DateDesc })
  @IsOptional()
  @IsEnum(BookSortBy)
  sort: BookSortBy = BookSortBy.DateDesc;
}

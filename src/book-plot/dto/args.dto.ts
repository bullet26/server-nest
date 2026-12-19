import { ArgsType, Field, ID } from '@nestjs/graphql';
import { IsMongoId } from 'class-validator';

@ArgsType()
export class BookPlotByBookIdArgs {
  @Field(() => ID, { nullable: true })
  @IsMongoId()
  bookID: string;
}

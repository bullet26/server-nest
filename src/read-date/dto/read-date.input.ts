import { Field, ID, InputType } from '@nestjs/graphql';
import { IsDate, IsMongoId } from 'class-validator';
import { DateScalar } from '../../common/scalars/date.scalar.js';

@InputType({ description: 'Input data for add reread book' })
export class ReadDateInput {
  @Field(() => ID)
  @IsMongoId()
  bookID!: string;

  @Field(() => DateScalar)
  @IsDate()
  readEnd!: Date;
}

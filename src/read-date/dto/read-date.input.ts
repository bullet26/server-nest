import { Field, ID, InputType } from '@nestjs/graphql';
import { DateScalar } from '../../common/scalars/date.scalar.js';

@InputType({ description: 'Input data for add reread book' })
export class ReadDateInput {
  @Field(() => ID)
  bookID!: string;

  @Field(() => DateScalar)
  readEnd!: Date;
}

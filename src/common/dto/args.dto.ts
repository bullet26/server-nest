import { ArgsType, Field, ID, Int } from '@nestjs/graphql';
import { IsMongoId, IsInt, IsOptional, Max, Min } from 'class-validator';

@ArgsType()
export class MongoIdArg {
  @Field(() => ID)
  @IsMongoId()
  id: string;
}

@ArgsType()
export class PaginationArgs {
  @Field(() => Int, { defaultValue: 50 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(200)
  limit = 50;

  @Field(() => Int, { defaultValue: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  page = 1;
}

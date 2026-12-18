import { Module } from '@nestjs/common';
import { DateScalar } from './scalars/date.scalar.js';

@Module({
  providers: [DateScalar],
})
export class CommonModule {}
s;

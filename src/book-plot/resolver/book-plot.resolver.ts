import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DescriptionPlot } from '../schema/description-plot.schema.js';
import { BookPlotService } from '../service/book-plot.service.js';
import { BookPlotByBookIdArgs } from '../dto/args.dto.js';
import { BookPlotInput, UpdateBookPlotInput } from '../dto/book-plot.input.js';

@Resolver(() => DescriptionPlot)
export class BookPlotResolver {
  constructor(private readonly bookPlotService: BookPlotService) {}

  @Query(() => DescriptionPlot, {
    nullable: true,
    description: 'Get one book plot by id',
  })
  getOneBookPlot(@Args() { bookID }: BookPlotByBookIdArgs) {
    return this.bookPlotService.getOneBookPlot(bookID);
  }

  @Mutation(() => DescriptionPlot, { description: 'Add book plot' })
  addBookPlot(
    @Args('input', { type: () => BookPlotInput }) input: BookPlotInput,
  ) {
    return this.bookPlotService.addBookPlot(input);
  }

  @Mutation(() => DescriptionPlot, { description: 'Update book plot' })
  updateBookPlot(
    @Args('input', { type: () => UpdateBookPlotInput })
    input: UpdateBookPlotInput,
  ) {
    return this.bookPlotService.updateBookPlot(input);
  }
}

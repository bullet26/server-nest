import { PipelineStage } from 'mongoose';

export const booksByYearPipeline: PipelineStage[] = [
  {
    $project: {
      year: { $year: '$readEnd' },
    },
  },
  {
    $group: {
      _id: '$year',
      count: { $sum: 1 },
    },
  },
  {
    $sort: { _id: 1 },
  },
  {
    $project: {
      _id: 0,
      count: '$count',
      period: '$_id',
    },
  },
];

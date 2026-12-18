import { PipelineStage } from 'mongoose';

export const booksByMonthPipeline = (year: number): PipelineStage[] => [
  {
    $match: {
      readEnd: {
        $gte: new Date(`${String(year)}-01-01`),
        $lt: new Date(`${String(year + 1)}-01-01`),
      },
    },
  },
  {
    $group: {
      _id: { $month: '$readEnd' },
      count: { $sum: 1 },
    },
  },
  {
    $project: {
      _id: 0,
      count: 1,
      period: '$_id',
    },
  },
  {
    $sort: { period: 1 },
  },
];

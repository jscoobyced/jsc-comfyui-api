import { WorkflowIndexes } from '../../models/workflow';

export const TwoImagesToVideoNodes: WorkflowIndexes = {
  prompt: {
    key: 'value',
    value: 16,
  },
  seed: {
    key: 'noise_seed',
    value: 19,
  },
  width: {
    key: 'width',
    value: 0,
  },
  height: {
    key: 'height',
    value: 0,
  },
  resolution: {
    key: 'megapixels',
    value: 59,
  },
};

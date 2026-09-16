import { WorkflowIndexes } from '../../models/workflow';

export const DoggyJgntNodes: WorkflowIndexes = {
  prompt: {
    key: 'text',
    value: 2,
  },
  negativePrompt: {
    key: 'text',
    value: 3,
  },
  seed: {
    key: 'seed',
    value: 5,
  },
  width: {
    key: 'width',
    value: 4,
  },
  height: {
    key: 'height',
    value: 4,
  },
};

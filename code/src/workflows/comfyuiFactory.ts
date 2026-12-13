import { WorkflowData, WorkflowNames } from '../models/workflow';
import { BarbieFluxNodes } from './barbie-flux/nodes';
import barbieFluxWorkflow from './barbie-flux/workflow.json';
import { DoggyJgntNodes } from './doggy-jgnt/nodes';
import doggyJgntWorkflow from './doggy-jgnt/workflow.json';
import { FluxDevNodes } from './flux-dev/nodes';
import fluxDevWorkflow from './flux-dev/workflow.json';
import { FluxSchnellNodes } from './flux-schnell/nodes';
import fluxSchnellWorkflow from './flux-schnell/workflow.json';
import { StableDiffusionNodes } from './stable-diffusion/nodes';
import sdWorkflow from './stable-diffusion/workflow.json';
import { TwoImagesToVideoNodes } from './two-images-to-video/nodes';
import twoImagesToVideoWorkflow from './two-images-to-video/workflow.json';
import { WanI2VNodes } from './wan-i2v/nodes';
import wanI2VWorkflow from './wan-i2v/workflow.json';
import { WanT2VNodes } from './wan-t2v/nodes';
import wanT2VWorkflow from './wan-t2v/workflow.json';
import { WomanDragonNodes } from './woman-dragon/nodes';
import womanDragonWorkflow from './woman-dragon/workflow.json';

export const getWorkflowData = (name: WorkflowNames): WorkflowData => {
  let workflow;
  let indexes;
  switch (name) {
    case WorkflowNames.STABLE_DIFFUSION:
      workflow = sdWorkflow;
      indexes = StableDiffusionNodes;
      break;
    case WorkflowNames.FLUX_DEV:
      workflow = fluxDevWorkflow;
      indexes = FluxDevNodes;
      break;
    case WorkflowNames.FLUX_SCHNELL:
      workflow = fluxSchnellWorkflow;
      indexes = FluxSchnellNodes;
      break;
    case WorkflowNames.WAN_I2V:
      workflow = wanI2VWorkflow;
      indexes = WanI2VNodes;
      break;
    case WorkflowNames.WAN_T2V:
      workflow = wanT2VWorkflow;
      indexes = WanT2VNodes;
      break;
    case WorkflowNames.WOMAN_DRAGON:
      workflow = womanDragonWorkflow;
      indexes = WomanDragonNodes;
      break;
    case WorkflowNames.BARBIE_FLUX:
      workflow = barbieFluxWorkflow;
      indexes = BarbieFluxNodes;
      break;
    case WorkflowNames.DOGGY_JGNT:
      workflow = doggyJgntWorkflow;
      indexes = DoggyJgntNodes;
      break;
    case WorkflowNames.TWO_IMAGES_TO_VIDEO:
      workflow = twoImagesToVideoWorkflow;
      indexes = TwoImagesToVideoNodes;
      break;
    default:
      throw new Error(`Unknown workflow name: ${name}`);
  }
  return {
    prompt: workflow,
    indexes,
  };
};

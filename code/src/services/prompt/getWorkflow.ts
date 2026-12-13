import { WorkflowNames } from '../../models/workflow';

export const getModel = (model: string): WorkflowNames => {
  switch (model) {
    case WorkflowNames.FLUX_DEV.valueOf():
      return WorkflowNames.FLUX_DEV;
    case WorkflowNames.FLUX_SCHNELL.valueOf():
      return WorkflowNames.FLUX_SCHNELL;
    case WorkflowNames.STABLE_DIFFUSION.valueOf():
      return WorkflowNames.STABLE_DIFFUSION;
    case WorkflowNames.WAN_I2V.valueOf():
      return WorkflowNames.WAN_I2V;
    case WorkflowNames.WAN_T2V.valueOf():
      return WorkflowNames.WAN_T2V;
    case WorkflowNames.WOMAN_DRAGON.valueOf():
      return WorkflowNames.WOMAN_DRAGON;
    case WorkflowNames.WOMAN_DRAGON.valueOf():
      return WorkflowNames.WOMAN_DRAGON;
    case WorkflowNames.TWO_IMAGES_TO_VIDEO.valueOf():
      return WorkflowNames.TWO_IMAGES_TO_VIDEO;
    default:
      return WorkflowNames.FLUX_SCHNELL;
  }
};

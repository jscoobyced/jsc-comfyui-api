import {
  Request as ExpressRequest,
  Response as ExpressResponse,
} from 'express';
import { getAssetData } from '../services/assets/getAssetData';
import { log } from '../services/utils/log';

export const getAssetDataRoute = async (
  request: ExpressRequest,
  response: ExpressResponse,
) => {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  const assetUUID = (request.params?.id as unknown as string)?.split('.')[0];
  // Check params is a UUID format
  if (
    !assetUUID ||
    !/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
      assetUUID,
    )
  ) {
    const error = `Invalid UUID format: ${assetUUID}`;
    log(error);
    response.status(400).json({ error });
    return;
  }
  // Get data from ComfyUI
  const assetResponse = await getAssetData(assetUUID);
  response
    .status(200)
    .header('Content-Type', 'application/json')
    .send(assetResponse);
};

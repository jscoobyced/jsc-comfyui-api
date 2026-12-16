import { AssetResponse, AssetType } from '../../models/asset';
import { log } from '../utils/log';
import { downloadAsset } from './downloadAsset';
import { getAssetUrl } from './getAssetUrl';
import { getHistory } from './getHistory';

export const getAsset = async (
  assetUUID: string,
  assetType: AssetType,
  isSubtitle = false,
): Promise<AssetResponse> => {
  const comfyuiUrl = process.env.COMFYUI_URL ?? undefined;
  if (!comfyuiUrl) {
    throw new Error('COMFYUI_URL is not defined');
  }
  const historyResult = await getHistory(comfyuiUrl, assetUUID);
  const assetUrl = getAssetUrl(historyResult, assetUUID, assetType, isSubtitle);
  if (!assetUrl) {
    log(`No image found for UUID ${assetUUID}`);
    return false;
  }
  const fullAssetUrl = `${comfyuiUrl}${assetUrl}`;
  log(`Downloading image from ${fullAssetUrl}...`);
  const assetBuffer: ArrayBuffer = await downloadAsset(fullAssetUrl);
  return assetBuffer;
};

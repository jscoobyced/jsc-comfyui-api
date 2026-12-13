import { AssetFileData } from '../../models/asset';
import { log } from '../utils/log';
import { getAssetFileData } from './getAssetFileData';
import { getHistory } from './getHistory';

export const getAssetData = async (
  assetUUID: string,
): Promise<AssetFileData> => {
  const comfyuiUrl = process.env.COMFYUI_URL ?? undefined;
  if (!comfyuiUrl) {
    throw new Error('COMFYUI_URL is not defined');
  }
  const historyResult = await getHistory(comfyuiUrl, assetUUID);
  const assetFileData = getAssetFileData(historyResult, assetUUID);
  if (
    !assetFileData.filename ||
    !assetFileData.subFolder ||
    !assetFileData.type
  ) {
    log(`No data found for UUID ${assetUUID}`);
    return { filename: '', subFolder: '', type: '' };
  }
  return assetFileData;
};

import { AssetFileData } from '../../models/asset';
import { HistoryData, HistoryRecord } from '../../models/history';

export const getAssetFileData = (
  historyData: HistoryData,
  assetUuid: string,
): AssetFileData => {
  const assetFileData: AssetFileData = {
    filename: '',
    subFolder: '',
    type: '',
  };
  if (Object.keys(historyData).length === 0) {
    return assetFileData;
  }
  const validHistoryData = historyData as Record<string, HistoryRecord>;
  for (const responseImageUuid in validHistoryData) {
    if (assetUuid === responseImageUuid) {
      const data: HistoryRecord = validHistoryData[assetUuid];
      const output = data.outputs;
      for (const key in output) {
        if ('images' in output[key]) {
          const images = output[key].images;
          for (const image of images) {
            assetFileData.filename = image.filename;
            assetFileData.subFolder = image.subFolder;
            assetFileData.type = image.type;
            return assetFileData;
          }
        }
      }
    }
  }
  return assetFileData;
};

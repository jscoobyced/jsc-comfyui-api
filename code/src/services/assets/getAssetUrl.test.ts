import { AssetType } from '../../models/asset';
import {
  HistoryVideos,
  sampleAssetUuid,
  sampleImageHistoryData,
  sampleVideoHistoryData,
} from '../../models/history';
import { getAssetUrl } from './getAssetUrl';

jest.mock('../utils/log');

describe('getAssetUrl', () => {
  it('should return the correct image URL when historyData contains valid data', () => {
    const result = getAssetUrl(
      sampleImageHistoryData,
      '86ee4289-0b56-42ca-8f52-d6ed180ed99f',
      AssetType.IMAGE,
    );
    expect(result).toBe('/api/view?filename=filename.png&subfolder=&type=temp');
  });

  it('should return the correct image URL when historyData contains valid data and a folder', () => {
    const historyData = sampleImageHistoryData;
    const images = historyData[sampleAssetUuid].outputs['123'];
    images.images[0].subFolder = 'folder';
    images.images[0].type = '';
    const result = getAssetUrl(
      historyData,
      '86ee4289-0b56-42ca-8f52-d6ed180ed99f',
      AssetType.IMAGE,
    );
    expect(result).toBe(
      '/api/view?filename=filename.png&subfolder=folder&type=',
    );
  });

  it('should return the correct video URL when historyData contains valid data', () => {
    const result = getAssetUrl(
      sampleVideoHistoryData,
      '86ee4289-0b56-42ca-8f52-d6ed180ed99f',
      AssetType.VIDEO,
    );
    expect(result).toBe('/api/view?filename=filename.mp4&subfolder=&type=temp');
  });

  it('should return the correct video URL when historyData contains valid data and a folder', () => {
    const historyData = sampleVideoHistoryData;
    const videos = historyData[sampleAssetUuid].outputs['123'] as HistoryVideos;
    videos.images[0].subFolder = 'folder';
    videos.images[0].type = '';
    const result = getAssetUrl(
      historyData,
      '86ee4289-0b56-42ca-8f52-d6ed180ed99f',
      AssetType.VIDEO,
    );
    expect(result).toBe(
      '/api/view?filename=filename.mp4&subfolder=folder/&type=',
    );
  });

  it('should return no image URL when historyData contains invlaid UUID', () => {
    const result = getAssetUrl(
      sampleImageHistoryData,
      '86ee4289-0b56-42ca-8f52-d6ed180ed99e',
      AssetType.IMAGE,
    );
    expect(result).toBe('');
  });
});

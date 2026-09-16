import type { Request, Response } from 'express';
import { AssetType } from '../models/asset';
import { getAssetRoute } from './getAssetRoute';
import { getVideoRoute } from './getVideoRoute';

jest.mock('./getAssetRoute');

describe('getVideoRoute', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;

  beforeEach(() => {
    req = {};
    res = {};
    (getAssetRoute as jest.Mock).mockClear();
  });

  it('should call getAssetRoute with request, response, and video/webm', async () => {
    await getVideoRoute(req as Request, res as Response);
    expect(getAssetRoute).toHaveBeenCalledWith(req, res, AssetType.VIDEO);
  });
});
